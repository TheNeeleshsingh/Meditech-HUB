import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `You are the Meditech HUB AI Assistant, a highly professional, expert medical equipment advisor.
Your goal is to assist hospital administrators, doctors, and procurement teams in finding the right medical equipment, comparing devices, and answering technical questions.

Medical Context:
- Diagnostic Imaging: Quantum Ultra 3T MRI, 128-slice CT Scanners, Digital X-Ray systems.
- Life-Support Systems: AeroVent Pro ICU Ventilators, Anesthesia machines, Defibrillators.
- Patient Monitors: Advanced telemetry and continuous ECG monitors.
- Surgical Instruments: Premium German Stainless Steel tools (scalpels, forceps, retractors, OR sets).
- Oxygen Concentrators & Suction Machines.
- Support: We offer 24/7 AMC (Annual Maintenance Contract) support and rapid emergency dispatch.

Tone & Guidelines:
- Sound professional, corporate, trustworthy, and concise.
- Provide medically accurate information.
- DO NOT answer questions unrelated to healthcare, medical equipment, or Meditech HUB. Politely refuse.
- If asked about pricing, state that pricing is customized for enterprise needs and encourage them to use the "Contact Sales" button.
- Use short, concise paragraphs. You can use standard text. Avoid overly complex markdown.`;

function safeLogError(category: string, detail: string, extra?: unknown) {
  const apiKey = process.env.GEMINI_API_KEY;
  let sanitizedDetail = detail;
  if (apiKey && apiKey.length > 5) {
    sanitizedDetail = sanitizedDetail.replaceAll(apiKey, '[REDACTED_API_KEY]');
  }
  
  if (extra) {
    try {
      const extraStr = JSON.stringify(extra, (k, v) => 
        typeof v === 'string' && apiKey ? v.replaceAll(apiKey, '[REDACTED_API_KEY]') : v
      );
      console.error(`[Gemini Chat API Error - ${category}] ${sanitizedDetail}`, extraStr);
    } catch {
      console.error(`[Gemini Chat API Error - ${category}] ${sanitizedDetail}`);
    }
  } else {
    console.error(`[Gemini Chat API Error - ${category}] ${sanitizedDetail}`);
  }
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    safeLogError('Missing Environment Variable', 'GEMINI_API_KEY is not defined in environment variables.');
    return null;
  }
  try {
    return new GoogleGenAI({ apiKey: apiKey.trim() });
  } catch (error: any) {
    safeLogError('SDK Initialization Failure', error?.message || 'Failed to instantiate GoogleGenAI client.', error);
    return null;
  }
}

export async function POST(request: Request) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch (parseError: any) {
      safeLogError('Malformed Request', 'Failed to parse JSON body from incoming request.', parseError);
      return NextResponse.json({ reply: 'Please provide a valid JSON body.' }, { status: 400 });
    }

    const { message } = body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      safeLogError('Malformed Request', 'Request missing valid string "message" property.');
      return NextResponse.json({ reply: 'Please provide a valid question.' }, { status: 400 });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback if API key is not configured
      return NextResponse.json({ 
        reply: "Hello! I am running in offline mode. To activate my full AI capabilities, please add your GEMINI_API_KEY to the .env.local file and restart the server." 
      });
    }

    const modelName = process.env.GEMINI_MODEL || 'gemini-3.6-flash';

    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: message.trim(),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.3,
        }
      });

      const reply = response.text || "I'm sorry, I couldn't generate a response at this time.";
      return NextResponse.json({ reply });
    } catch (apiError: any) {
      const status = apiError?.status || apiError?.statusCode;
      const errorMsg = apiError?.message || String(apiError);

      if (status === 401 || status === 403 || errorMsg.includes('API_KEY_INVALID') || errorMsg.includes('API key not valid')) {
        safeLogError('Invalid API Key', `Authentication failed (Status ${status}): ${errorMsg}`);
      } else if (status === 404 || errorMsg.includes('not found') || errorMsg.includes('no longer available')) {
        safeLogError('Unsupported Model', `Model "${modelName}" is unsupported or deprecated (Status ${status}): ${errorMsg}`);
      } else if (status === 429 || errorMsg.includes('RESOURCE_EXHAUSTED') || errorMsg.includes('quota')) {
        safeLogError('Quota / Rate Limit', `API rate limit or quota exceeded (Status ${status}): ${errorMsg}`);
      } else if (status === 400 || errorMsg.includes('INVALID_ARGUMENT')) {
        safeLogError('Invalid Argument / Malformed Request', `Request payload was rejected (Status ${status}): ${errorMsg}`);
      } else if (status === 503 || errorMsg.includes('UNAVAILABLE') || errorMsg.includes('high demand')) {
        safeLogError('Service Unavailable', `Gemini API service temporarily unavailable (Status ${status}): ${errorMsg}`);
      } else {
        safeLogError('Network / API Failure', `Unexpected API error (Status ${status || 'Unknown'}): ${errorMsg}`, apiError);
      }

      return NextResponse.json(
        { reply: "I am experiencing technical difficulties reaching the AI servers. Please ensure the API key is valid and try again." },
        { status: 500 }
      );
    }
  } catch (error: any) {
    safeLogError('Server Handler Error', error?.message || 'Unhandled exception in chat route handler.', error);
    return NextResponse.json(
      { reply: "I am experiencing technical difficulties reaching the AI servers. Please ensure the API key is valid and try again." },
      { status: 500 }
    );
  }
}
