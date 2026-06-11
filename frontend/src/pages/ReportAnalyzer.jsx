import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart, Download } from 'lucide-react';
import axios from 'axios';
import html2pdf from 'html2pdf.js';

const ReportAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const exportPDF = () => {
    const element = document.getElementById('report-results-container');
    const opt = {
      margin:       0.5,
      filename:     'MediSense_Lab_Report.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) setFile(droppedFile);
  };

  useEffect(() => {
    const handleGlobalPaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          setFile(file);
          break;
        }
      }
    };
    window.addEventListener('paste', handleGlobalPaste);
    return () => window.removeEventListener('paste', handleGlobalPaste);
  }, []);
    
  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await axios.post('http://localhost:8000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setResult(response.data);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Error: Could not connect to the AI engine. Please ensure the backend server is running and try again.");
      setResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 pt-32">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-expanded font-bold text-white mb-6 tracking-tight drop-shadow-lg">Report Analyzer</h1>
        <p className="text-slate-300 text-lg md:text-xl font-light">Upload your lab results, doctor's prescriptions, or a photo of your tablets to get a simplified AI summary, uses, and key takeaways.</p>
      </div>

      {!result ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-12 rounded-[2rem] border border-white/10 hover:border-sohub-neon/40 transition-colors text-center cursor-pointer bg-white/5 shadow-2xl"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileUpload').click()}
        >
          <input type="file" id="fileUpload" className="hidden" onChange={(e) => setFile(e.target.files[0])} accept=".pdf,.png,.jpg,.jpeg" />
          
          <div className="w-24 h-24 bg-black/40 rounded-full flex items-center justify-center mx-auto mb-8 text-medical-500 border border-white/10 shadow-inner group-hover:border-sohub-neon/30 transition-colors">
            <Upload size={40} />
          </div>
          
          {file ? (
            <div className="mb-10">
              <p className="text-2xl font-expanded text-white">{file.name}</p>
              <p className="text-slate-400 mt-2">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          ) : (
            <>
              <h3 className="text-3xl font-expanded text-white mb-4">Drag & Drop your report here</h3>
              <p className="text-slate-400 mb-10 font-light">Supports PDF, JPG, PNG up to 10MB or paste from clipboard.</p>
            </>
          )}

          <button 
            onClick={(e) => { e.stopPropagation(); handleAnalyze(); }}
            disabled={!file || isAnalyzing}
            className={`px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all ${!file ? 'bg-black/40 text-slate-500 cursor-not-allowed border border-white/5' : 'bg-white text-black hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] border border-white'} flex items-center justify-center gap-3 mx-auto min-w-[240px]`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </>
            ) : (
              "Analyze Report"
            )}
          </button>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
          id="report-results-container"
        >
          <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
            <h2 className="text-4xl font-expanded text-white flex items-center gap-4 tracking-tight drop-shadow-md">
              <FileText className="text-sohub-neon w-10 h-10" /> Analysis Results
              {isAnalyzing && <div className="w-6 h-6 border-2 border-sohub-neon border-t-transparent rounded-full animate-spin ml-4"></div>}
            </h2>
            <button 
              onClick={() => {setResult(null); setFile(null);}}
              className="p-3 bg-transparent rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="flex justify-end mb-6 print:hidden">
            <button 
              onClick={exportPDF}
              className="flex items-center gap-2 text-sohub-neon hover:text-blue-400 transition-colors uppercase tracking-widest font-expanded text-sm border border-sohub-neon/30 px-6 py-2 rounded-full hover:bg-sohub-neon/10"
            >
              <Download size={16} /> Export PDF
            </button>
          </div>

          <div className="glass-panel p-8 rounded-3xl bg-white/5 border border-white/10 shadow-xl">
            <h3 className="font-expanded text-2xl text-white mb-4 drop-shadow-sm">Simple Summary</h3>
            <p className="text-slate-300 font-light text-lg leading-relaxed whitespace-pre-line">{result.summary}</p>
          </div>

          <div className="glass-panel p-8 rounded-3xl bg-white/5 border border-white/10 shadow-xl">
            <h3 className="font-expanded text-2xl text-white mb-4 flex items-center gap-3 drop-shadow-sm">
              <Activity className="text-sohub-neon" size={24} /> Detailed Analysis
            </h3>
            <p className="text-slate-300 font-light text-lg leading-relaxed whitespace-pre-line">{result.detailedAnalysis}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel p-8 rounded-3xl bg-white/5 border border-white/10 shadow-xl">
              <h3 className="font-expanded text-2xl text-white mb-6 drop-shadow-sm">Key Findings</h3>
              <ul className="space-y-4">
                {result.keyFindings?.map((finding, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    {finding.status === 'normal' ? (
                      <CheckCircle className="text-medical-500 mt-1 flex-shrink-0 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" size={20} />
                    ) : (
                      <AlertCircle className="text-sohub-neon mt-1 flex-shrink-0 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" size={20} />
                    )}
                    <span className="text-slate-300 font-light whitespace-pre-line">{finding.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel p-8 rounded-3xl bg-white/5 border border-white/10 shadow-xl">
              <h3 className="font-expanded text-2xl text-white mb-6 flex items-center gap-3 drop-shadow-sm">
                <Heart className="text-sohub-neon" size={24} /> Health Suggestions
              </h3>
              <ul className="space-y-4">
                {result.healthSuggestions?.map((suggestion, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-sohub-neon mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
                    <span className="text-slate-300 font-light whitespace-pre-line">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-3xl bg-black/40 border border-white/10">
            <h3 className="font-expanded text-2xl text-white mb-6 drop-shadow-sm">Questions to ask your Doctor</h3>
            <ul className="list-disc list-inside space-y-3 text-slate-300 font-light text-lg">
              {result.questionsForDoctor?.map((q, idx) => (
                <li key={idx} className="whitespace-pre-line">{q}</li>
              ))}
            </ul>
          </div>

        </motion.div>
      )}
    </div>
  );
};

export default ReportAnalyzer;
