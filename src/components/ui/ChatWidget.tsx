'use client';

import { useState, useRef, useEffect } from 'react';

const API_BASE = 'https://multi-tenant-chatbot-production-55f0.up.railway.app';
const BOT_ID = 'indie_global';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  ts: Date;
}

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: "👋 Hi! I'm your publishing assistant. How can I help you today?",
      ts: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Allow external CTA buttons to open the chat widget
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener('open-chat-widget', handleOpen);
    return () => window.removeEventListener('open-chat-widget', handleOpen);
  }, []);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: generateId(), role: 'user', text, ts: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Widget-API-Key': 'sk_indie_global_live',
        },
        body: JSON.stringify({
          bot_id: BOT_ID,
          question: text,
          session_id: "session_" + Math.random().toString(36).slice(2, 9),
        }),
      });

      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const data = await res.json();

      const reply = data.answer ?? 'Got it! Our team will follow up shortly.';

      const botMsg: Message = { id: generateId(), role: 'bot', text: reply, ts: new Date() };
      setMessages((prev) => [...prev, botMsg]);
      if (!open) setUnread((n) => n + 1);
    } catch (error) {
      console.error(error);
      const errMsg: Message = {
        id: generateId(),
        role: 'bot',
        text: "I'm having trouble connecting right now. Please try again or call us directly!",
        ts: new Date(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* ── Chat Panel ───────────────────────────────────────────────── */}
      <div
        className={`
          fixed bottom-24 right-6 z-[9999]
          w-[340px] sm:w-[380px] max-h-[520px]
          flex flex-col rounded-2xl overflow-hidden shadow-2xl
          border border-white/10
          bg-[#1c1008]/95 backdrop-blur-xl
          transition-all duration-300 ease-out
          ${open
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
          }
        `}
        style={{ fontFamily: 'var(--font-body, system-ui)' }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-[#b8860b] to-[#d4a017] shrink-0">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
              <path d="M0 0h24v24H0z" fill="none" />
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm leading-tight">Publishing Assistant</p>
            <p className="text-white/70 text-xs">Indie Global Publications</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 transition-colors text-white"
            aria-label="Close chat"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0 scrollbar-thin">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'bot' && (
                <div className="w-7 h-7 rounded-full bg-[#b8860b]/30 border border-[#b8860b]/50 flex items-center justify-center shrink-0 mr-2 mt-0.5 text-xs">
                  📚
                </div>
              )}
              <div
                className={`
                  max-w-[78%] px-3 py-2 rounded-2xl text-sm leading-relaxed
                  ${msg.role === 'user'
                    ? 'bg-[#b8860b] text-white rounded-br-sm'
                    : 'bg-white/10 text-white/90 rounded-bl-sm border border-white/10'
                  }
                `}
              >
                {msg.text}
                <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-white/60 text-right' : 'text-white/40'}`}>
                  {msg.ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="w-7 h-7 rounded-full bg-[#b8860b]/30 border border-[#b8860b]/50 flex items-center justify-center shrink-0 mr-2 mt-0.5 text-xs">
                📚
              </div>
              <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-[#b8860b] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-[#b8860b] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-[#b8860b] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-3 py-3 border-t border-white/10 bg-black/20 shrink-0 flex gap-2 items-center">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask about our services…"
            disabled={loading}
            className="
              flex-1 bg-white/10 border border-white/15 rounded-xl
              px-3 py-2 text-sm text-white placeholder:text-white/40
              focus:outline-none focus:border-[#b8860b]/70 focus:bg-white/15
              transition-colors disabled:opacity-50
            "
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="
              w-9 h-9 rounded-xl bg-[#b8860b] hover:bg-[#d4a017]
              flex items-center justify-center shrink-0
              transition-all duration-200 active:scale-95
              disabled:opacity-40 disabled:cursor-not-allowed
              shadow-lg shadow-[#b8860b]/30
            "
            aria-label="Send message"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-white fill-current">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Floating Toggle Button ───────────────────────────────────── */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          fixed bottom-6 right-6 z-[9999]
          w-14 h-14 rounded-full
          bg-gradient-to-br from-[#b8860b] to-[#7a5c00]
          hover:from-[#d4a017] hover:to-[#9a7200]
          shadow-xl shadow-[#b8860b]/40
          flex items-center justify-center
          transition-all duration-300 active:scale-95
          border-2 border-white/20
          group
        "
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {/* Pulse ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#b8860b]/60 animate-ping" />
        )}

        {/* Icon */}
        <span className="relative transition-transform duration-300 group-hover:scale-110 text-xl">
          {open ? '✕' : '💬'}
        </span>

        {/* Unread badge */}
        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
            {unread}
          </span>
        )}
      </button>
    </>
  );
}
