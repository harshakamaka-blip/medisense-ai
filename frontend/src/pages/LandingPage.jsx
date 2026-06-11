import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, MessageSquare, FileText, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <MessageSquare className="text-sohub-neon w-8 h-8" />,
      title: "AI Medical Chat",
      description: "Ask questions about symptoms and health in simple language. Get safe, educational insights instantly.",
    },
    {
      icon: <Shield className="text-sohub-neon w-8 h-8" />,
      title: "Emergency Detection",
      description: "Smart algorithms that detect critical symptoms and immediately suggest emergency care when needed.",
    },
    {
      icon: <FileText className="text-sohub-neon w-8 h-8" />,
      title: "Report Analyzer",
      description: "Upload medical PDFs or images to get simple summaries, key findings, and questions for your doctor.",
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden pt-20">

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-6xl mx-auto flex flex-col items-start text-left">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium text-xs tracking-widest uppercase mb-12 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sohub-neon opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sohub-neon"></span>
              </span>
              Next-Gen Health Intelligence
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl md:text-8xl lg:text-9xl font-expanded font-bold tracking-tighter text-white mb-10 leading-[0.95]"
            >
              Absolute <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sohub-neon to-medical-500 drop-shadow-2xl">Clarity.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl md:text-3xl text-slate-300 mb-16 max-w-3xl font-light leading-relaxed"
            >
              Demystify medical jargon, analyze lab reports, and get intelligent health insights instantly with our state-of-the-art AI.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
            >
              <Link
                to="/reports"
                className="group relative px-10 py-5 rounded-full bg-sohub-neon text-white font-expanded font-bold text-lg overflow-hidden w-full sm:w-auto shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:scale-105 transition-all duration-300"
              >
                <span className="relative flex items-center justify-center gap-3 uppercase tracking-wider text-sm">
                  Analyze Lab Report <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <Link
                to="/chat"
                className="px-10 py-5 rounded-full glass-panel text-white font-expanded font-bold text-sm uppercase tracking-wider border border-white/20 transition-all hover:bg-white/10 hover:scale-105 w-full sm:w-auto text-center shadow-lg"
              >
                Start Consultation
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 z-10 border-t border-white/10">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-expanded font-bold text-white tracking-tighter leading-[1.1]">
              Intelligent <br />
              Capabilities
            </h2>
            <p className="text-xl text-slate-300 max-w-md font-light leading-relaxed">
              Powered by advanced neural networks to provide you with the most accurate and safe educational insights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group relative glass-panel p-10 rounded-[2rem] hover:-translate-y-4 transition-all duration-500 bg-white/5 border border-white/10 hover:border-sohub-neon/40 shadow-2xl"
              >
                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-black/40 flex items-center justify-center mb-10 border border-white/10 group-hover:border-sohub-neon/50 group-hover:scale-110 transition-all duration-500 shadow-inner">
                    {feature.icon}
                  </div>
                  <h3 className="text-3xl font-expanded font-bold text-white mb-6 tracking-tight">{feature.title}</h3>
                  <p className="text-slate-300 leading-relaxed font-light text-lg">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
