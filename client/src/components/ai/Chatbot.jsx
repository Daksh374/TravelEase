import { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../../services/api';
import { MessageCircle, X, Send, Bot, Loader2, Minimize2 } from 'lucide-react';

const Chatbot = () => {
  const { user } = useSelector((s) => s.auth);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! 👋 I\'m TravelBot. Ask me anything about travel — destinations, tips, visas, packing, and more!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.slice(-8).map(({ role, content }) => ({ role, content }));
      const { data } = await api.post('/ai/chat', { message: input, history });
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      const msg = err.response?.data?.message?.includes('not configured')
        ? 'AI chat requires GROQ_API_KEY in server/.env'
        : 'Sorry, I couldn\'t process that. Please try again.';
      setMessages((prev) => [...prev, { role: 'assistant', content: msg }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const quickQueries = ['Best beaches in Goa?', 'Budget trip to Rajasthan?', 'Visa for Thailand?'];

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        id="chatbot-toggle"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        title="Chat with TravelBot"
      >
        {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 h-[520px] bg-[#1E293B] border border-[#334155] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b border-[#334155] bg-gradient-to-r from-[#1A56DB]/20 to-[#FF6B35]/10">
            <div className="w-9 h-9 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-xl flex items-center justify-center">
              <Bot size={18} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-white text-sm">TravelBot</p>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <p className="text-xs text-emerald-400">Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)}>
              <Minimize2 size={16} className="text-slate-400 hover:text-white transition-colors" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot size={13} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#1A56DB] text-white rounded-tr-sm'
                    : 'bg-[#0F172A] text-slate-200 rounded-tl-sm border border-[#334155]'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 justify-start">
                <div className="w-7 h-7 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={13} className="text-white" />
                </div>
                <div className="bg-[#0F172A] border border-[#334155] rounded-2xl rounded-tl-sm px-4 py-2.5">
                  <Loader2 size={16} className="text-[#1A56DB] animate-spin" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick queries */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap">
              {quickQueries.map((q) => (
                <button key={q} onClick={() => { setInput(q); }}
                  className="text-xs px-3 py-1.5 bg-[#334155]/60 hover:bg-[#1A56DB]/20 border border-[#334155] hover:border-[#1A56DB]/50 rounded-full text-slate-400 hover:text-white transition-all">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-[#334155]">
            {!user && (
              <p className="text-xs text-amber-400 mb-2 text-center">Login to use TravelBot</p>
            )}
            <div className="flex gap-2">
              <input
                className="flex-1 bg-[#0F172A] border border-[#334155] text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#1A56DB] transition-all"
                placeholder={user ? 'Ask me anything...' : 'Login to chat'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                disabled={!user}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading || !user}
                className="w-10 h-10 bg-[#1A56DB] hover:bg-[#1447B8] disabled:opacity-40 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
