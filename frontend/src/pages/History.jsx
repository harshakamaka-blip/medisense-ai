import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History as HistoryIcon, User, Settings, FileText, HeartPulse, MessageSquare, ChevronRight, ChevronDown, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const mockHistory = [];

const History = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate();

  const handleChat = (item) => {
    navigate('/chat', { state: { initialMessage: `I want to discuss my ${item.title} from ${item.date}.` } });
  };
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 pt-32 min-h-[100dvh]">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-16 border-b border-white/10 pb-12">
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-sohub-neon to-medical-500 p-1">
          <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
            <User size={48} className="text-white" />
          </div>
        </div>
        <div className="text-center md:text-left flex-grow">
          <h1 className="text-4xl md:text-5xl font-expanded font-bold text-white mb-2 tracking-tight">John Doe</h1>
          <p className="text-slate-400 text-lg">johndoe@example.com</p>
          <div className="flex gap-4 mt-6 justify-center md:justify-start">
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-2 rounded-full font-expanded text-sm uppercase tracking-widest transition-colors flex items-center gap-2">
              <Settings size={16} /> Edit Profile
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-expanded text-white flex items-center gap-3">
          <HistoryIcon className="text-sohub-neon" /> Your Medical History
        </h2>
        <p className="text-slate-400 font-light mb-8">Access your past analyses, symptom checks, and chats.</p>

        <div className="space-y-4">
        <div className="space-y-4">
          {mockHistory.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10 shadow-lg backdrop-blur-sm">
              <HistoryIcon className="text-slate-600 w-16 h-16 mx-auto mb-6" />
              <h3 className="text-2xl font-expanded text-white mb-2">No Medical History</h3>
              <p className="text-slate-400 font-light text-lg">Your symptom checks, chats, and lab reports will appear here.</p>
            </div>
          ) : (
            mockHistory.map((item) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={item.id}
                onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex flex-col cursor-pointer transition-colors group shadow-lg backdrop-blur-sm overflow-hidden"
              >
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-xl bg-black/40 flex items-center justify-center border border-white/5">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-expanded text-lg mb-1">{item.title}</h3>
                      <p className="text-slate-500 text-sm font-light">{item.date}</p>
                    </div>
                  </div>
                  {selectedItem === item.id ? (
                    <ChevronDown className="text-sohub-neon transition-colors" />
                  ) : (
                    <ChevronRight className="text-slate-500 group-hover:text-sohub-neon transition-colors" />
                  )}
                </div>
                
                <AnimatePresence>
                  {selectedItem === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/10 bg-black/20"
                    >
                      <div className="p-6 space-y-6">
                        <div>
                          <h4 className="text-white font-expanded text-sm mb-2">Summary</h4>
                          <p className="text-slate-300 font-light leading-relaxed">{item.summary}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-white font-expanded text-sm mb-2">Key Takeaways</h4>
                          <ul className="space-y-2">
                            {item.suggestions.map((sug, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-slate-300 font-light text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-sohub-neon mt-1.5 flex-shrink-0"></div>
                                {sug}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="pt-4 flex justify-end">
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleChat(item); }}
                            className="flex items-center gap-2 bg-sohub-neon text-white px-6 py-2 rounded-full font-expanded text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                          >
                            <MessageCircle size={16} /> Chat about this
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default History;
