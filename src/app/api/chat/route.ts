import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

let ai: any = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  } catch (error) {
    console.warn("Failed to initialize GoogleGenAI", error);
  }
}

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

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ reply: "Please provide a valid question." }, { status: 400 });
    }

    if (!ai) {
      // Fallback if API key is not set
      return NextResponse.json({ reply: "Hello! I am running in offline mode. To activate my full AI capabilities, please add your GEMINI_API_KEY to the .env file and restart the server." });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3,
      }
    });

    const reply = response.text || "I'm sorry, I couldn't generate a response at this time.";

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ reply: "I am experiencing technical difficulties reaching the AI servers. Please ensure the API key is valid and try again." }, { status: 500 });
  }
}
