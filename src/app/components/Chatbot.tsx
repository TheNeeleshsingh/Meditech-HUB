'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';

type Message = { role: 'user' | 'assistant'; text: string };

const SUGGESTED_QUESTIONS = [
  "Best ICU Ventilator?",
  "Compare MRI vs CT",
  "What is an ECG?",
  "Surgical Equipment"
];

const ChatIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hello! I'm the Meditech AI Assistant. How can I help you find the right medical equipment today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen]);

  // Don't show chatbot on admin pages
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg = text.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Connection error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .typing-dot {
          animation: typing 1.4s infinite ease-in-out both;
          background-color: var(--secondary);
          border-radius: 50%;
          display: inline-block;
          height: 6px;
          margin: 0 2px;
          width: 6px;
        }
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes typing {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
        .chat-glass {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        body.dark .chat-glass {
          background: rgba(11, 17, 32, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
        }
        .suggested-btn {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-main);
          border-radius: 12px;
          padding: 8px 14px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
        }
        .suggested-btn:hover {
          border-color: var(--secondary);
          color: var(--secondary);
          background: rgba(0, 180, 216, 0.05);
          transform: translateY(-2px);
        }
        body.dark .suggested-btn:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.05);
        }
        .chat-hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .chat-hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed', bottom: '30px', right: '30px', width: '64px', height: '64px',
          borderRadius: '50%', background: 'linear-gradient(135deg, #0077b6, #023e8a)', 
          color: 'white', border: 'none',
          boxShadow: '0 8px 24px rgba(2, 62, 138, 0.4)', cursor: 'pointer', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        aria-label="Toggle AI Chat"
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <ChatIcon />
        )}
      </button>

      {isOpen && (
        <div className="chat-glass" style={{
          position: 'fixed', bottom: '110px', right: '30px', width: '380px', height: '600px',
          borderRadius: '20px',
          boxShadow: 'var(--shadow-lg)', zIndex: 1000, display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeInUp 0.3s ease forwards'
        }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', 
            padding: '20px', color: 'white', display: 'flex', alignItems: 'center', gap: '14px'
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 12 2.1 12"></path><path d="M12 12 21.9 12"></path><path d="M12 12 12 21.9"></path><path d="M12 12 12 2.1"></path></svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Meditech AI</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 'normal', opacity: 0.8 }}>Enterprise Medical Assistant</span>
            </div>
          </div>
          
          <div className="chat-hide-scrollbar" style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                background: msg.role === 'user' ? 'linear-gradient(135deg, #0077b6, #023e8a)' : 'var(--surface-alt)',
                color: msg.role === 'user' ? 'white' : 'var(--text-main)',
                padding: '14px 18px', borderRadius: '16px', maxWidth: '85%', fontSize: '0.95rem',
                borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
                borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px',
                lineHeight: '1.5',
                border: msg.role === 'assistant' ? '1px solid var(--border)' : 'none',
                boxShadow: msg.role === 'user' ? '0 4px 12px rgba(2, 62, 138, 0.2)' : '0 2px 8px rgba(0,0,0,0.02)'
              }}>
                {msg.text}
              </div>
            ))}
            
            {isLoading && (
              <div style={{ 
                alignSelf: 'flex-start', background: 'var(--surface-alt)', padding: '14px 18px', 
                borderRadius: '16px', borderBottomLeftRadius: '4px', border: '1px solid var(--border)',
                display: 'flex', gap: '4px', alignItems: 'center'
              }}>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-hide-scrollbar" style={{ padding: '0 16px 12px', display: 'flex', gap: '8px', overflowX: 'auto' }}>
            {messages.length === 1 && SUGGESTED_QUESTIONS.map((q, idx) => (
              <button key={idx} className="suggested-btn" onClick={() => handleSend(q)}>
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', borderTop: '1px solid var(--border)', padding: '16px', background: 'var(--surface)', borderBottomLeftRadius: '20px', borderBottomRightRadius: '20px' }}>
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about our equipment..." 
              style={{ flex: 1, padding: '14px 18px', border: '1px solid var(--border)', borderRadius: '24px', background: 'var(--surface-alt)', color: 'var(--text-main)', outline: 'none', transition: 'all 0.3s', fontSize: '0.95rem' }}
              onFocus={(e) => { e.target.style.borderColor = 'var(--secondary)'; e.target.style.background = 'var(--surface)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'var(--surface-alt)'; }}
            />
            <button type="submit" disabled={isLoading} style={{ background: 'var(--primary)', border: 'none', color: 'white', padding: '0 24px', borderRadius: '24px', marginLeft: '12px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s', opacity: isLoading ? 0.7 : 1 }}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
