import React from 'react';
import { Heart, Activity } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white/5 border-t border-white/10 pt-12 pb-8 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Activity className="text-sohub-neon" size={24} />
            <span className="font-expanded font-bold text-white tracking-widest uppercase">MediSense AI</span>
          </div>
          
          <div className="text-sm text-slate-400 font-light flex items-center gap-2">
            Built with <Heart size={14} className="text-sohub-neon" /> for professional healthcare assistance
          </div>

          <div className="flex gap-6 text-sm text-slate-400 font-expanded tracking-wider uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Emergency Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
