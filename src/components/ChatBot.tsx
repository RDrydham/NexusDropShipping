import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import './ChatBot.css';

interface Msg { role: 'bot' | 'user'; text: string; }

const replies: Record<string, string> = {
  'hello': 'Hey there! 👋 Welcome to NEXUS. How can I help you today?',
  'shipping': 'We offer global shipping! Standard delivery takes 3-12 days depending on your location. Express options available at checkout.',
  'return': 'We have a 30-day hassle-free return policy. Simply go to your orders and initiate a return. We cover shipping!',
  'payment': 'We accept all major credit/debit cards, PayPal, Stripe, UPI, net banking, and even crypto payments!',
  'track': 'You can track your order from the "My Orders" section. We provide real-time tracking with email & SMS updates.',
  'discount': 'Use code NEXUS20 for 20% off your first order! We also have flash deals updated daily. 🎉',
};

const getReply = (msg: string): string => {
  const lower = msg.toLowerCase();
  for (const [key, val] of Object.entries(replies)) {
    if (lower.includes(key)) return val;
  }
  return "Thanks for reaching out! Our AI is analyzing your question. For immediate assistance, you can email support@nexus.store or check our FAQ section. Is there anything else I can help with?";
};

const ChatBot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'bot', text: "Hi! I'm NEXUS AI Assistant 🤖 Ask me about products, shipping, returns, or anything else!" }
  ]);
  const [input, setInput] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMsgs(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMsgs(prev => [...prev, { role: 'bot', text: getReply(userMsg) }]);
    }, 800);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="chatbot glass" initial={{opacity:0,y:20,scale:0.9}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:0.9}}>
            <div className="chat-header">
              <div className="chat-header-info">
                <Bot size={20}/>
                <div><h4>NEXUS AI</h4><span className="chat-status">● Online</span></div>
              </div>
              <button onClick={() => setOpen(false)}><X size={18}/></button>
            </div>
            <div className="chat-body" ref={bodyRef}>
              {msgs.map((m, i) => (
                <div key={i} className={`chat-msg ${m.role}`}>
                  <div className="chat-msg-icon">{m.role === 'bot' ? <Bot size={14}/> : <User size={14}/>}</div>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
            <div className="chat-input-wrap">
              <input
                placeholder="Ask me anything..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
              />
              <button onClick={send} className="chat-send"><Send size={16}/></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        className="chat-fab"
        onClick={() => setOpen(!open)}
        whileHover={{scale:1.1}}
        whileTap={{scale:0.95}}
      >
        {open ? <X size={24}/> : <MessageCircle size={24}/>}
      </motion.button>
    </>
  );
};

export default ChatBot;
