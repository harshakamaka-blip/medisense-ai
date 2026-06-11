import React, { useState, useEffect } from 'react';
import { Send, User, Bot, AlertCircle, Activity, Globe, Phone, ImagePlus, X, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const Chat = () => {
  const location = useLocation();
  const [language, setLanguage] = useState('en');

  const content = {
    en: {
      welcome: "Hello! I'm MediSense AI. How can I help you understand your health today? Please remember I am an AI assistant and cannot provide medical diagnoses.",
      emergencyTitle: "CRITICAL MEDICAL EMERGENCY",
      emergencyDesc: "Your symptoms indicate a potentially life-threatening medical condition. Stop using this application immediately and seek professional emergency medical care.",
      emergencyContactTitle: "Call Emergency Services Now",
      emergencyMsg: "I've detected symptoms that require immediate medical attention. Please seek emergency care or call your local emergency number immediately.",
      placeholder: "Describe your symptoms (e.g., 'I have a mild headache')...",
      disclaimer: "AI can make mistakes. Always consult a real doctor for medical advice.",
      dismiss: "I understand, return to chat",
      online: "Online",
      assistantName: "MediSense Assistant"
    },
    te: {
      welcome: "నమస్కారం! నేను మెడీసెన్స్ AI. ఈ రోజు మీ ఆరోగ్యం గురించి అర్థం చేసుకోవడంలో నేను మీకు ఎలా సహాయపడగలను? దయచేసి గుర్తుంచుకోండి, నేను కేవలం AI ని, వైద్య నిర్ధారణలను అందించలేను.",
      emergencyTitle: "క్లిష్టమైన వైద్య అత్యవసరం",
      emergencyDesc: "మీరు చెప్పిన లక్షణాలు ప్రాణాంతకం కావచ్చు. దయచేసి వెంటనే ఈ యాప్‌ని ఉపయోగించడం ఆపి, తక్షణ అత్యవసర వైద్య సహాయం తీసుకోండి.",
      emergencyContactTitle: "వెంటనే అత్యవసర సేవలకు కాల్ చేయండి",
      emergencyMsg: "తక్షణ వైద్య సహాయం అవసరమయ్యే లక్షణాలను నేను గుర్తించాను. దయచేసి అత్యవసర సంరక్షణను ఆశ్రయించండి లేదా వెంటనే మీ స్థానిక అత్యవసర నంబర్‌కు కాల్ చేయండి.",
      placeholder: "మీ లక్షణాలను వివరించండి (ఉదా: 'నాకు తలనొప్పిగా ఉంది')...",
      disclaimer: "AI తప్పులు చేయవచ్చు. వైద్య సలహా కోసం ఎల్లప్పుడూ నిజమైన వైద్యుడిని సంప్రదించండి.",
      dismiss: "నేను అర్థం చేసుకున్నాను, చాట్‌కి తిరిగి వెళ్ళు",
      online: "ఆన్‌లైన్",
      assistantName: "మెడీసెన్స్ సహాయకుడు"
    }
  };

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      content: content[language].welcome
    }
  ]);
  
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [chatFile, setChatFile] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    // If navigated from History with an initial message, auto-send it
    if (location.state?.initialMessage) {
      const msg = location.state.initialMessage;
      // We don't want this to re-trigger endlessly. React router state persists.
      // Easiest way is to clear the state so it only runs once.
      window.history.replaceState({}, document.title);
      autoSend(msg);
    }
  }, [location.state]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };
      
      rec.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };
      
      setRecognition(rec);
    }
  }, []);

  const toggleListening = () => {
    if (!recognition) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.lang = language === 'en' ? 'en-US' : 'te-IN';
      recognition.start();
      setIsListening(true);
    }
  };

  const emergencyKeywords = [
    'chest pain', 'difficulty breathing', 'stroke symptoms', 'severe bleeding', 'loss of consciousness',
    'ఛాతీ నొప్పి', 'ఊపిరి పీల్చుకోవడంలో ఇబ్బంది', 'పక్షవాతం', 'తీవ్రమైన రక్తస్రావం', 'స్పృహ కోల్పోవడం'
  ];

  useEffect(() => {
    const handleGlobalPaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          setChatFile(file);
          break;
        }
      }
    };
    
    document.addEventListener('paste', handleGlobalPaste);
    return () => document.removeEventListener('paste', handleGlobalPaste);
  }, []);

  const generateResponse = (message, lang) => {
    const msg = message.toLowerCase();
    
    if (lang === 'en') {
      if (msg.includes('headache') || msg.includes('fever')) {
        return "Headaches and fever are very common and can be caused by dehydration, viral infections, or stress.\n\n**Suggestions for Relief:**\n- Drink plenty of water.\n- Rest in a quiet, dark room.\n- Apply a cool compress.\n- Over-the-counter pain relievers may help.\n\n*Note: If your symptoms are sudden and severe, seek medical care immediately.*";
      }
      if (msg.includes('cbc') || msg.includes('blood report')) {
        return "I see you're asking about your CBC Blood Report. Based on your records, your Complete Blood Count shows normal hemoglobin (14.2 g/dL) and white blood cell levels, which means your immune system is functioning well. However, your Vitamin D levels are slightly low (22 ng/mL).\n\n**Recommendation:**\nConsider taking a daily Vitamin D supplement and getting some sun exposure. Would you like me to suggest some Vitamin D rich foods?";
      }
      if (msg.includes('ibuprofen')) {
        return "Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID) used to reduce fever and treat pain or inflammation.\n\n**Important:**\nAlways take Ibuprofen with food or milk to prevent stomach upset. Do not exceed the recommended daily dosage (usually 1200mg/day over-the-counter).";
      }
      return `Based on your mention of "${message}", this could be related to several common factors. \n\n**General Advice:**\nEnsure you are getting enough rest, staying hydrated, and monitoring your symptoms. Many mild symptoms resolve on their own with good self-care.\n\n*However, since I am an AI, I recommend consulting with a healthcare professional if your symptoms persist for more than a few days or worsen significantly.*`;
    } else {
      if (msg.includes('తలనొప్పి') || msg.includes('headache') || msg.includes('జ్వరం')) {
        return "తలనొప్పులు మరియు జ్వరం చాలా సాధారణం. ఇవి డీహైడ్రేషన్ లేదా వైరల్ ఇన్ఫెక్షన్ల వల్ల సంభవించవచ్చు.\n\n**ఉపశమనం కోసం సూచనలు:**\n- పుష్కలంగా నీరు త్రాగాలి.\n- విశ్రాంతి తీసుకోండి.\n- చల్లని కంప్రెస్ వర్తించండి.\n- ఓవర్-ది-కౌంటర్ మందులు సహాయపడవచ్చు.\n\n*గమనిక: లక్షణాలు తీవ్రంగా ఉంటే, వెంటనే వైద్యుడిని సంప్రదించండి.*";
      }
      if (msg.includes('cbc') || msg.includes('రక్త')) {
        return "మీ CBC రక్త నివేదిక గురించి మీరు అడుగుతున్నారని నేను చూస్తున్నాను. మీ హిమోగ్లోబిన్ మరియు తెల్ల రక్త కణాల స్థాయిలు సాధారణంగా ఉన్నాయి. అయితే, మీ విటమిన్ డి స్థాయిలు కొద్దిగా తక్కువగా ఉన్నాయి (22 ng/mL).\n\n**సిఫార్సు:**\nవిటమిన్ డి సప్లిమెంట్ తీసుకోవడం మరియు ఎండలో కొంత సమయం గడపడం గురించి ఆలోచించండి.";
      }
      return `మీరు చెప్పిన "${message}" ఆధారంగా, ఇది అనేక సాధారణ కారణాల వల్ల కావచ్చు. \n\n**సాధారణ సలహా:**\nమీరు తగినంత విశ్రాంతి తీసుకుంటున్నారని, హైడ్రేటెడ్‌గా ఉన్నారని నిర్ధారించుకోండి. మంచి స్వీయ-సంరక్షణతో అనేక తేలికపాటి లక్షణాలు వాటంతట అవే పరిష్కరించబడతాయి.`;
    }
  };

  const handleLanguageChange = () => {
    const newLang = language === 'en' ? 'te' : 'en';
    setLanguage(newLang);
    setMessages([{
      id: Date.now(),
      role: 'ai',
      content: content[newLang].welcome
    }]);
    setShowEmergency(false);
  };

  const autoSend = async (userMessage) => {
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: userMessage }]);
    setIsTyping(true);
    await processMessage(userMessage, null);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() && !chatFile) return;

    const userMessage = input || "Sent an image.";
    const currentFile = chatFile;
    
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: userMessage }]);
    setInput('');
    setChatFile(null);
    setIsTyping(true);

    await processMessage(userMessage, currentFile);
  };

  const processMessage = async (userMessage, fileToUpload) => {
    const isEmergency = emergencyKeywords.some(keyword => userMessage.toLowerCase().includes(keyword));
    
    if (isEmergency) {
      setShowEmergency(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          role: 'ai', 
          content: content[language].emergencyMsg 
        }]);
        setIsTyping(false);
      }, 1000);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('message', userMessage);
      formData.append('language', language);
      if (fileToUpload) {
        formData.append('file', fileToUpload);
      }
      
      const response = await axios.post('http://localhost:8000/api/chat', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'ai', 
        content: response.data.response 
      }]);
    } catch (error) {
      console.error("Backend error:", error);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'ai', 
        content: language === 'te' 
          ? "క్షమించండి, AI సర్వర్ కనెక్షన్ కోల్పోయింది. దయచేసి బ్యాకెండ్ సర్వర్‌ను పునఃప్రారంభించండి."
          : "Sorry, I could not connect to the AI engine. Please ensure the backend server is running."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-4 pt-24 h-[100dvh] flex flex-col relative">
      
      <AnimatePresence>
        {showEmergency && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-3xl p-4 overflow-y-auto"
          >
            <div className="bg-[#0C1016]/80 w-full max-w-3xl rounded-3xl shadow-[0_0_100px_rgba(239,68,68,0.6)] overflow-hidden border border-red-500/50 my-8 backdrop-blur-md">
              <div className="p-8 md:p-16 text-center text-white relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.15)_0%,rgba(0,0,0,0)_70%)] pointer-events-none"></div>
                
                <AlertCircle className="w-28 h-28 mx-auto mb-8 animate-[pulse_1s_ease-in-out_infinite] text-red-500 relative z-10 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" />
                
                <h2 className="text-3xl md:text-5xl font-expanded font-bold mb-6 tracking-tight relative z-10">
                  {content[language].emergencyTitle}
                </h2>
                
                <p className="text-xl font-light text-slate-300 mb-10 leading-relaxed relative z-10">
                  {content[language].emergencyDesc}
                </p>
                
                <div className="bg-black/50 rounded-2xl p-8 mb-10 border border-white/10 relative z-10">
                  <h3 className="text-xl font-expanded mb-6 text-white flex items-center justify-center gap-3">
                    <Phone className="animate-bounce text-red-500" /> {content[language].emergencyContactTitle}
                  </h3>
                  
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <a href="tel:911" className="flex items-center justify-center gap-3 bg-red-600 text-white px-10 py-5 rounded-full font-bold text-2xl hover:bg-red-500 hover:scale-105 transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] border border-red-400">
                      <Phone size={24} /> 911
                    </a>
                  </div>
                </div>

                <button 
                  onClick={() => setShowEmergency(false)}
                  className="text-slate-400 hover:text-white pb-1 font-light transition-colors relative z-10 underline decoration-white/20"
                >
                  {content[language].dismiss}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-grow glass-panel rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        
        {/* Chat Header */}
        <div className="px-8 py-6 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-full text-sohub-neon shadow-sm group-hover:border-sohub-neon/30 transition-colors">
              <Activity size={20} className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            </div>
            <div>
              <h2 className="font-expanded text-lg tracking-wide text-white">{content[language].assistantName}</h2>
              <p className="text-xs text-sohub-neon font-light flex items-center gap-2 mt-1 drop-shadow-sm">
                <span className="w-2 h-2 rounded-full bg-sohub-neon animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span> {content[language].online}
              </p>
            </div>
          </div>
          
          <button 
            onClick={handleLanguageChange}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full text-xs font-expanded tracking-widest text-white transition-colors uppercase shadow-sm backdrop-blur-sm"
          >
            <Globe size={14} />
            {language === 'en' ? 'తెలుగు' : 'English'}
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-grow p-8 overflow-y-auto space-y-8 flex flex-col scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg border border-white/10 ${msg.role === 'user' ? 'bg-black/60 text-white' : 'bg-medical-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`p-5 rounded-3xl whitespace-pre-wrap font-light text-[15px] leading-relaxed shadow-lg backdrop-blur-md ${
                msg.role === 'user' 
                  ? 'bg-black/40 text-white rounded-tr-sm border border-white/10' 
                  : 'bg-white/10 text-white rounded-tl-sm border border-white/5'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-4 max-w-[80%]">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-medical-500 text-black flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)] border border-white/10">
                <Bot size={18} />
              </div>
              <div className="p-5 rounded-3xl bg-white/5 rounded-tl-sm border border-white/5 flex items-center gap-2 shadow-sm backdrop-blur-md">
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-black/40 border-t border-white/10 backdrop-blur-md">
          {chatFile && (
            <div className="mb-4 flex items-center gap-4 bg-black/40 p-3 rounded-2xl max-w-sm border border-white/10 shadow-sm backdrop-blur-md">
              <div className="w-14 h-14 bg-black/60 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center border border-white/10">
                <img src={URL.createObjectURL(chatFile)} alt="Upload preview" className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-sm font-expanded text-white truncate drop-shadow-sm">{chatFile.name}</p>
                <p className="text-xs text-slate-400 font-light mt-1">{(chatFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button onClick={() => setChatFile(null)} className="p-2 bg-white/5 hover:bg-sohub-neon rounded-full text-slate-300 hover:text-white transition-colors border border-white/5">
                <X size={16} />
              </button>
            </div>
          )}
          <form onSubmit={handleSend} className="relative flex items-center gap-3">
            <input 
              type="file" 
              id="chatFileUpload" 
              className="hidden" 
              accept=".jpg,.jpeg,.png"
              onChange={(e) => setChatFile(e.target.files[0])}
            />
            <button
              type="button"
              onClick={() => document.getElementById('chatFileUpload').click()}
              className="p-4 text-slate-300 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/10 shadow-sm backdrop-blur-sm"
              title="Upload Image"
            >
              <ImagePlus size={22} />
            </button>
            
            <button
              type="button"
              onClick={toggleListening}
              className={`p-4 rounded-full transition-all border shadow-sm backdrop-blur-sm ${
                isListening 
                  ? 'bg-red-500/20 text-red-500 border-red-500/50 animate-[pulse_1.5s_ease-in-out_infinite]' 
                  : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border-white/10'
              }`}
              title="Voice Input"
            >
              <Mic size={22} />
            </button>
            
            <div className="relative flex-grow">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={content[language].placeholder}
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-16 text-white placeholder-slate-400 focus:outline-none focus:border-white/30 transition-colors font-light text-[15px] shadow-sm backdrop-blur-sm"
              />
              <button
                type="submit"
                disabled={(!input.trim() && !chatFile)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-white hover:bg-slate-200 text-black hover:scale-105 rounded-full transition-transform disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
          <p className="text-center text-[11px] font-light tracking-wide text-slate-500 mt-4 uppercase">{content[language].disclaimer}</p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
