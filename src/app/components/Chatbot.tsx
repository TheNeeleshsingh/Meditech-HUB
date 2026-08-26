'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';

type Message = { role: 'user' | 'assistant'; text: string; time?: string };

const SUGGESTED_QUESTIONS = [
  "⚡ Best ICU Ventilator?",
  "🔬 Compare MRI vs CT",
  "🫀 What is an ECG?",
  "🩺 Fetal & Maternal Monitor",
  "🛡️ Equipment Warranty & AMC"
];

const ChatIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      text: "Hello! I'm your Meditech Clinical Equipment Advisor. How can I assist you with hospital procurement, specifications, or product comparisons today?",
      time: 'Just now'
    }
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
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text: userMsg, time: now }]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Connection error. Please check your internet connection or API settings.", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleClear = () => {
    setMessages([
      { 
        role: 'assistant', 
        text: "Chat cleared. How can I assist you with medical equipment specifications or quotes today?",
        time: 'Just now'
      }
    ]);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .meditech-chat-window {
          position: fixed;
          bottom: 92px;
          right: 24px;
          width: min(400px, calc(100vw - 32px));
          height: min(540px, calc(100dvh - 110px));
          max-height: calc(100dvh - 110px);
          border-radius: 20px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--border, rgba(0, 0, 0, 0.08));
          animation: chatSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transform-origin: bottom right;
        }

        :global(body.dark) .meditech-chat-window,
        body.dark .meditech-chat-window {
          background: rgba(13, 20, 36, 0.94);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 25px 60px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(0, 229, 255, 0.15);
        }

        @keyframes chatSlideUp {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .chat-header-action {
          background: rgba(255, 255, 255, 0.15);
          border: none;
          color: white;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .chat-header-action:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.08);
        }

        .typing-dot {
          animation: chatTyping 1.4s infinite ease-in-out both;
          background-color: var(--secondary, #00b4d8);
          border-radius: 50%;
          display: inline-block;
          height: 6px;
          margin: 0 2px;
          width: 6px;
        }
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes chatTyping {
          0%, 80%, 100% { transform: scale(0.4); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }

        .suggested-btn {
          background: var(--surface, #ffffff);
          border: 1px solid var(--border, #e2e8f0);
          color: var(--text-main, #0f172a);
          border-radius: 20px;
          padding: 7px 13px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .suggested-btn:hover {
          border-color: var(--secondary, #00b4d8);
          color: var(--secondary, #00b4d8);
          background: rgba(0, 180, 216, 0.08);
          transform: translateY(-1px);
        }
        :global(body.dark) .suggested-btn,
        body.dark .suggested-btn {
          background: rgba(255, 255, 255, 0.05);
          color: #e2e8f0;
          border-color: rgba(255, 255, 255, 0.12);
        }
        :global(body.dark) .suggested-btn:hover,
        body.dark .suggested-btn:hover {
          color: #38bdf8;
          border-color: #38bdf8;
          background: rgba(56, 189, 248, 0.12);
        }

        .chat-hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .chat-hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @media (max-width: 480px) {
          .meditech-chat-window {
            right: 12px;
            left: 12px;
            width: auto;
            bottom: 84px;
            height: calc(100dvh - 100px);
            border-radius: 16px;
          }
        }
      `}} />

      {/* Floating Toggle Button */}
      <button 
        id="meditech-chat-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #0284c7, #0369a1)',
          color: 'white',
          border: 'none',
          boxShadow: '0 8px 24px rgba(2, 132, 199, 0.45), 0 0 0 2px rgba(255, 255, 255, 0.2)',
          cursor: 'pointer',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease'
        }}
        aria-label={isOpen ? "Close AI Assistant" : "Open Meditech AI Assistant"}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <ChatIcon />
        )}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="meditech-chat-window" id="meditech-chat-modal" role="dialog" aria-label="Meditech AI Assistant">
          {/* Header */}
          <div style={{ 
            background: 'linear-gradient(135deg, #0f172a, #0369a1)', 
            padding: '14px 18px',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                position: 'relative',
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0284c7, #38bdf8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(2, 132, 199, 0.35)'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2">
                  <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
                  <path d="M12 12 2.1 12"></path>
                  <path d="M12 12 21.9 12"></path>
                  <path d="M12 12 12 21.9"></path>
                  <path d="M12 12 12 2.1"></path>
                </svg>
                {/* Online pulse indicator */}
                <span style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#22c55e',
                  border: '2px solid #0f172a'
                }}></span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontWeight: '700', fontSize: '1rem', letterSpacing: '-0.01em' }}>Meditech AI</span>
                  <span style={{ fontSize: '0.65rem', background: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', padding: '1px 6px', borderRadius: '10px', fontWeight: 'bold' }}>ONLINE</span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: '400' }}>Clinical Equipment Advisor</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button 
                onClick={handleClear}
                className="chat-header-action"
                title="Reset conversation"
                aria-label="Clear chat"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                  <path d="M21 3v5h-5"></path>
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                  <path d="M8 16H3v5"></path>
                </svg>
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="chat-header-action"
                title="Minimize chat"
                aria-label="Close chat"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
          
          {/* Messages Body */}
          <div className="chat-hide-scrollbar" style={{ 
            flex: 1, 
            padding: '16px', 
            overflowY: 'auto', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '12px' 
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '86%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start',
                gap: '4px'
              }}>
                <div style={{
                  background: msg.role === 'user' 
                    ? 'linear-gradient(135deg, #0284c7, #0369a1)' 
                    : 'var(--surface-alt, #f8fafc)',
                  color: msg.role === 'user' ? '#ffffff' : 'var(--text-main, #0f172a)',
                  padding: '11px 15px', 
                  borderRadius: '16px', 
                  fontSize: '0.88rem',
                  borderBottomRightRadius: msg.role === 'user' ? '3px' : '16px',
                  borderBottomLeftRadius: msg.role === 'assistant' ? '3px' : '16px',
                  lineHeight: '1.5',
                  border: msg.role === 'assistant' ? '1px solid var(--border, #e2e8f0)' : 'none',
                  boxShadow: msg.role === 'user' ? '0 4px 12px rgba(2, 132, 199, 0.25)' : '0 2px 6px rgba(0,0,0,0.03)',
                  wordBreak: 'break-word',
                  whiteSpace: 'pre-line'
                }}>
                  {msg.text}
                </div>
                {msg.time && (
                  <span style={{ 
                    fontSize: '0.68rem', 
                    color: 'var(--text-muted, #94a3b8)', 
                    padding: '0 4px' 
                  }}>
                    {msg.time}
                  </span>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div style={{ 
                alignSelf: 'flex-start', 
                background: 'var(--surface-alt, #f8fafc)', 
                padding: '12px 16px', 
                borderRadius: '16px', 
                borderBottomLeftRadius: '3px', 
                border: '1px solid var(--border, #e2e8f0)',
                display: 'flex', 
                gap: '4px', 
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', marginRight: '6px' }}>Thinking</span>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Prompts */}
          <div className="chat-hide-scrollbar" style={{ 
            padding: '4px 14px 10px', 
            display: 'flex', 
            gap: '6px', 
            overflowX: 'auto',
            flexShrink: 0
          }}>
            {messages.length <= 2 && SUGGESTED_QUESTIONS.map((q, idx) => (
              <button 
                key={idx} 
                className="suggested-btn" 
                onClick={() => handleSend(q.replace(/^[^\w]+/, ''))}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={handleSubmit} 
            style={{ 
              display: 'flex', 
              borderTop: '1px solid var(--border, #e2e8f0)', 
              padding: '12px 14px', 
              background: 'var(--surface, #ffffff)',
              flexShrink: 0,
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <input 
              id="meditech-chat-input"
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about hospital equipment, specs..." 
              style={{ 
                flex: 1, 
                padding: '10px 14px', 
                border: '1px solid var(--border, #cbd5e1)', 
                borderRadius: '20px', 
                background: 'var(--surface-alt, #f8fafc)', 
                color: 'var(--text-main, #0f172a)', 
                outline: 'none', 
                transition: 'all 0.2s', 
                fontSize: '0.88rem' 
              }}
              onFocus={(e) => { 
                e.target.style.borderColor = 'var(--secondary, #0284c7)'; 
                e.target.style.boxShadow = '0 0 0 2px rgba(2, 132, 199, 0.15)';
              }}
              onBlur={(e) => { 
                e.target.style.borderColor = 'var(--border, #cbd5e1)'; 
                e.target.style.boxShadow = 'none';
              }}
            />
            <button 
              id="meditech-chat-send-btn"
              type="submit" 
              disabled={isLoading || !input.trim()} 
              style={{ 
                background: 'linear-gradient(135deg, #0284c7, #0369a1)', 
                border: 'none', 
                color: 'white', 
                width: '38px',
                height: '38px',
                borderRadius: '50%', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: (isLoading || !input.trim()) ? 'not-allowed' : 'pointer', 
                fontWeight: 'bold', 
                transition: 'all 0.2s', 
                opacity: (isLoading || !input.trim()) ? 0.5 : 1,
                flexShrink: 0
              }}
              aria-label="Send Message"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
