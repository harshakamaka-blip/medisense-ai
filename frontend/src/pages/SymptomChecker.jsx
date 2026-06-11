import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, Activity, AlertCircle, ShieldAlert, HeartPulse, Shield, Plus, X, Mic, Download } from 'lucide-react';
import axios from 'axios';
import html2pdf from 'html2pdf.js';

const commonSymptoms = [
  "Headache", "Fever", "Cough", "Fatigue", "Nausea", "Dizziness", "Sore Throat", "Muscle Ache"
];

const emergencyKeywords = ['chest pain', 'shortness of breath', 'stroke', 'severe bleeding', 'unconscious'];

const SymptomChecker = () => {
  const [step, setStep] = useState(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [results, setResults] = useState(null);
  
  // Step 2 state
  const [duration, setDuration] = useState(null);
  const [hasConditions, setHasConditions] = useState(null);
  
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  React.useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setCurrentInput((prev) => prev + (prev ? ' ' : '') + transcript);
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
      recognition.lang = 'en-US';
      recognition.start();
      setIsListening(true);
    }
  };

  const exportPDF = () => {
    const element = document.getElementById('symptom-results-container');
    const opt = {
      margin:       0.5,
      filename:     'MediSense_Symptom_Report.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#0C1016' },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handleAddSymptom = (symptom) => {
    if (!selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
      
      // Check emergency
      if (emergencyKeywords.some(kw => symptom.toLowerCase().includes(kw))) {
        setShowEmergency(true);
      }
    }
    setCurrentInput("");
  };

  const removeSymptom = (symptom) => {
    setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
  };

  const handleNext = () => {
    if (step === 1 && selectedSymptoms.length > 0) {
      setStep(2);
    } else if (step === 2) {
      analyzeSymptoms();
    }
  };

  const analyzeSymptoms = async () => {
    setIsAnalyzing(true);
    setStep(3);
    
    try {
      const response = await axios.post('http://localhost:8000/api/symptoms', {
        symptoms: selectedSymptoms,
        duration: duration,
        hasConditions: hasConditions
      });
      setResults(response.data);
    } catch (error) {
      console.error("Failed to fetch from AI backend:", error);
      // Fallback to mock if backend fails
      setResults({
        conditions: [
          { name: "Viral Fever", probability: 85 },
          { name: "Common Cold", probability: 60 },
          { name: "Influenza", probability: 45 }
        ],
        reasoning: "The combination of fever and headache is extremely common in viral infections. The absence of specific localized pain suggests a systemic viral response rather than a bacterial infection.",
        severity: "Moderate Concern",
        recommendations: [
          "Get plenty of rest and stay hydrated.",
          "Monitor your temperature every 4-6 hours.",
          "Take over-the-counter fever reducers if uncomfortable.",
          "Visit a doctor if symptoms persist beyond 3 days or worsen."
        ]
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-4 mb-12">
      {[1, 2, 3].map((num) => (
        <div key={num} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-expanded font-bold text-lg transition-all duration-500 ${step >= num ? 'bg-sohub-neon text-white shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'bg-white/5 text-slate-500 border border-white/10'}`}>
            {num}
          </div>
          {num < 3 && (
            <div className={`w-16 h-[2px] mx-2 transition-all duration-500 ${step > num ? 'bg-sohub-neon' : 'bg-white/10'}`}></div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen relative pt-32 pb-20 px-4 sm:px-6 lg:px-12">
      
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
                <h2 className="text-3xl md:text-5xl font-expanded font-bold mb-6 tracking-tight relative z-10">⚠️ Emergency Warning</h2>
                <p className="text-xl font-light text-slate-300 mb-10 leading-relaxed relative z-10">
                  Your symptoms may indicate a serious medical condition. Please seek immediate medical attention.
                </p>
                <div className="flex justify-center gap-6 relative z-10">
                  <a href="tel:911" className="bg-red-600 text-white px-10 py-5 rounded-full font-bold text-2xl hover:bg-red-500 hover:scale-105 transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] border border-red-400">
                    Call 911
                  </a>
                </div>
                <button onClick={() => setShowEmergency(false)} className="mt-8 text-slate-400 hover:text-white underline relative z-10">I understand the risks</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-expanded font-bold text-white mb-6 drop-shadow-lg flex items-center justify-center gap-4">
            <HeartPulse className="text-sohub-neon" size={48} />
            Intelligent Symptom Checker
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Our AI engine will analyze your symptoms and provide a comprehensive assessment of possible conditions.
          </p>
        </div>

        {renderStepIndicator()}

        <motion.div 
          className="glass-panel p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl bg-black/40 backdrop-blur-xl relative overflow-hidden"
          layout
        >
          {/* Medical Disclaimer persistent on all steps */}
          <div className="absolute top-0 left-0 right-0 bg-medical-500/20 border-b border-medical-500/30 p-3 flex items-center justify-center gap-2 text-medical-200 text-xs font-expanded tracking-widest uppercase">
            <ShieldAlert size={14} /> This assessment is AI-generated and for educational purposes only.
          </div>

          <div className="pt-8">
            <AnimatePresence mode="wait">
              
              {/* Step 1: Input Symptoms */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-expanded text-white mb-2">What are your symptoms?</h2>
                  <p className="text-slate-400 font-light mb-8">Type your symptoms below or select from the common options.</p>
                  
                  <div className="relative">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                    <input 
                      type="text" 
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && currentInput.trim() && handleAddSymptom(currentInput.trim())}
                      placeholder="e.g., headache, mild fever..."
                      className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-16 pr-28 text-white placeholder-slate-500 focus:outline-none focus:border-sohub-neon transition-colors text-lg shadow-inner"
                    />
                    <button
                      type="button"
                      onClick={toggleListening}
                      className={`absolute right-16 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all ${
                        isListening 
                          ? 'text-red-500 bg-red-500/10 animate-[pulse_1.5s_ease-in-out_infinite]' 
                          : 'text-slate-400 hover:text-white hover:bg-white/10'
                      }`}
                      title="Voice Input"
                    >
                      <Mic size={22} />
                    </button>
                    <button 
                      onClick={() => currentInput.trim() && handleAddSymptom(currentInput.trim())}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-white text-black p-3 rounded-full hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    >
                      <Plus size={20} />
                    </button>
                  </div>

                  {selectedSymptoms.length > 0 && (
                    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                      <h3 className="text-sm font-expanded text-slate-400 uppercase tracking-widest mb-4">Selected Symptoms</h3>
                      <div className="flex flex-wrap gap-3">
                        {selectedSymptoms.map((symptom, idx) => (
                          <span key={idx} className="flex items-center gap-2 bg-sohub-neon/20 border border-sohub-neon/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-md">
                            {symptom}
                            <button onClick={() => removeSymptom(symptom)} className="hover:text-rose-400 transition-colors"><X size={14} /></button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-expanded text-slate-400 uppercase tracking-widest mb-4">Common Symptoms</h3>
                    <div className="flex flex-wrap gap-3">
                      {commonSymptoms.map((symptom, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => handleAddSymptom(symptom)}
                          disabled={selectedSymptoms.includes(symptom)}
                          className="bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 border border-white/10 text-slate-300 px-4 py-2 rounded-full text-sm transition-colors"
                        >
                          + {symptom}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-8">
                    <button 
                      onClick={handleNext}
                      disabled={selectedSymptoms.length === 0}
                      className="flex items-center gap-3 bg-white text-black px-10 py-4 rounded-full font-expanded font-bold uppercase tracking-widest disabled:opacity-50 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    >
                      Continue <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Follow-up Questions */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-expanded text-white mb-2 flex items-center gap-3">
                    <Activity className="text-medical-500" /> AI Assessment
                  </h2>
                  <p className="text-slate-400 font-light mb-8">Please answer a few follow-up questions to help narrow down the possibilities.</p>

                  <div className="space-y-6">
                    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                      <p className="text-white text-lg mb-4">How long have you had these symptoms?</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['Less than 24h', '1-3 days', '4-7 days', 'Over a week'].map(opt => (
                          <button 
                            key={opt} 
                            onClick={() => setDuration(opt)}
                            className={`p-3 border rounded-xl transition-colors text-sm ${
                              duration === opt 
                                ? 'border-sohub-neon bg-sohub-neon/20 text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]' 
                                : 'border-white/20 text-slate-300 hover:border-sohub-neon hover:text-white hover:bg-sohub-neon/10'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                      <p className="text-white text-lg mb-4">Do you have any existing medical conditions?</p>
                      <div className="grid grid-cols-2 gap-3">
                        <button 
                          onClick={() => setHasConditions('Yes')}
                          className={`p-3 border rounded-xl transition-colors text-sm ${
                            hasConditions === 'Yes'
                              ? 'border-sohub-neon bg-sohub-neon/20 text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]' 
                              : 'border-white/20 text-slate-300 hover:border-sohub-neon hover:text-white hover:bg-sohub-neon/10'
                          }`}
                        >
                          Yes
                        </button>
                        <button 
                          onClick={() => setHasConditions('No')}
                          className={`p-3 border rounded-xl transition-colors text-sm ${
                            hasConditions === 'No'
                              ? 'border-sohub-neon bg-sohub-neon/20 text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]' 
                              : 'border-white/20 text-slate-300 hover:border-sohub-neon hover:text-white hover:bg-sohub-neon/10'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-8">
                    <button onClick={() => setStep(1)} className="text-slate-400 hover:text-white transition-colors">Back</button>
                    <button 
                      onClick={handleNext}
                      className="flex items-center gap-3 bg-sohub-neon text-white px-10 py-4 rounded-full font-expanded font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                    >
                      Analyze <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Analysis Results */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8 min-h-[400px] flex flex-col justify-center"
                >
                  {isAnalyzing ? (
                    <div className="flex flex-col items-center justify-center space-y-6">
                      <div className="relative w-24 h-24">
                        <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-sohub-neon rounded-full border-t-transparent animate-spin"></div>
                        <Shield className="absolute inset-0 m-auto text-medical-500 animate-pulse" size={32} />
                      </div>
                      <h3 className="text-2xl font-expanded text-white animate-pulse">Running Diagnostic AI...</h3>
                      <p className="text-slate-400 font-light">Cross-referencing symptoms with medical databases.</p>
                    </div>
                  ) : results && (
                    <div id="symptom-results-container" className="space-y-8 bg-black/40 md:bg-transparent p-6 md:p-0 rounded-2xl">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-white/10 pb-8">
                        <div>
                          <h2 className="text-4xl font-expanded text-white mb-2">Assessment Complete</h2>
                          <p className="text-slate-400 font-light text-lg">Based on {selectedSymptoms.join(", ")}</p>
                        </div>
                        <div className={`px-6 py-3 rounded-full border font-expanded font-bold uppercase tracking-widest text-sm flex items-center gap-2 ${
                          results.severity === 'High Concern' ? 'bg-red-500/20 border-red-500 text-red-400' :
                          results.severity === 'Moderate Concern' ? 'bg-medical-500/20 border-medical-500 text-medical-400' :
                          'bg-green-500/20 border-green-500 text-green-400'
                        }`}>
                          <AlertCircle size={18} /> {results.severity}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <h3 className="text-xl font-expanded text-white">Possible Conditions</h3>
                          <div className="space-y-4">
                            {results.conditions.map((cond, idx) => (
                              <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl">
                                <div className="flex justify-between text-white mb-2">
                                  <span className="font-expanded">{cond.name}</span>
                                  <span className="text-medical-500">{cond.probability}% Match</span>
                                </div>
                                <div className="h-2 bg-black/50 rounded-full overflow-hidden">
                                  <div className="h-full bg-gradient-to-r from-sohub-neon to-medical-500 rounded-full" style={{ width: `${cond.probability}%` }}></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                            <h3 className="text-xl font-expanded text-white mb-4">AI Reasoning</h3>
                            <p className="text-slate-300 font-light leading-relaxed">{results.reasoning}</p>
                          </div>
                          
                          <div className="bg-sohub-neon/10 border border-sohub-neon/30 p-6 rounded-2xl">
                            <h3 className="text-xl font-expanded text-white mb-4 flex items-center gap-2">
                              <ShieldAlert className="text-sohub-neon" size={20} /> Recommended Actions
                            </h3>
                            <ul className="space-y-3">
                              {results.recommendations.map((rec, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-slate-300 font-light">
                                  <div className="w-1.5 h-1.5 rounded-full bg-sohub-neon mt-2 flex-shrink-0"></div>
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-center gap-6 pt-8 border-t border-white/10 mt-8">
                        <button 
                          onClick={exportPDF}
                          className="flex items-center gap-2 text-sohub-neon hover:text-blue-400 transition-colors uppercase tracking-widest font-expanded text-sm border border-sohub-neon/30 px-6 py-3 rounded-full hover:bg-sohub-neon/10"
                        >
                          <Download size={16} /> Export PDF
                        </button>
                        <button 
                          onClick={() => { setStep(1); setSelectedSymptoms([]); setResults(null); }}
                          className="text-slate-400 hover:text-white transition-colors uppercase tracking-widest font-expanded text-sm border border-white/10 px-6 py-3 rounded-full hover:bg-white/5"
                        >
                          Start New Assessment
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SymptomChecker;
