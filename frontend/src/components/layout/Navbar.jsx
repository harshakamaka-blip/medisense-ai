import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageSquare, MoreHorizontal, X, Activity, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', number: '/01' },
    { name: 'Dashboard', path: '/dashboard', number: '/02' },
    { name: 'AI Chat', path: '/chat', number: '/03' },
    { name: 'Analysis', path: '/reports', number: '/04' },
    { name: 'Symptom Check', path: '/symptoms', number: '/05' },
    { name: 'History', path: '/history', number: '/06' },
  ];

  return (
    <>
      {/* Floating Top Nav */}
      <nav className="fixed top-6 right-6 z-[60] flex items-center gap-4">
        {location.pathname !== '/chat' && (
          <Link 
            to="/chat" 
            onClick={() => setIsMenuOpen(false)}
            className="hidden md:flex items-center bg-black/40 backdrop-blur-md border border-white/20 text-white pl-6 pr-2 py-2 rounded-full font-semibold text-sm tracking-wider uppercase hover:scale-105 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            CHAT WITH MEDISENSE
            <div className="ml-4 w-8 h-8 rounded-full bg-sohub-neon flex items-center justify-center">
              <MessageSquare size={16} className="text-white" />
            </div>
          </Link>
        )}

        <Link 
          to="/login"
          className="flex items-center justify-center w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white hover:scale-105 hover:bg-white/10 transition-all shadow-xl"
          title="Sign In / Profile"
        >
          <User size={20} />
        </Link>
        
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 text-white pl-6 pr-2 py-2 rounded-full font-semibold text-sm tracking-wider uppercase hover:scale-105 hover:bg-white/20 transition-all shadow-xl"
        >
          {isMenuOpen ? 'CLOSE' : 'MENU'}
          <div className="ml-4 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center">
            {isMenuOpen ? <X size={16} /> : <MoreHorizontal size={16} />}
          </div>
        </button>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xl overflow-y-auto block"
          >
            <div className="min-h-full flex flex-col relative z-10">
              {/* The Vivid Blue Glow */}
              <div className="absolute right-0 top-0 bottom-0 w-[400px] bg-[radial-gradient(ellipse_at_right,rgba(59,130,246,0.25)_0%,rgba(0,0,0,0)_70%)] pointer-events-none z-0"></div>
              <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.15)_0%,rgba(0,0,0,0)_70%)] pointer-events-none z-0"></div>

              <div className="px-8 lg:px-24 pt-32 pb-12 flex-grow relative z-10 flex flex-col">
                <div className="max-w-6xl w-full my-auto">
                  {navLinks.map((link) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: parseInt(link.number[2]) * 0.1 }}
                      key={link.path}
                      className="border-b border-white/5"
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="group flex items-baseline py-8 lg:py-12 w-fit"
                      >
                        <span className={`font-expanded text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter transition-colors duration-300 ${location.pathname === link.path ? 'text-white' : 'text-slate-500 group-hover:text-sohub-neon'}`}>
                          {link.name}
                        </span>
                        <span className="ml-4 text-slate-600 font-sans text-lg md:text-xl font-light group-hover:text-sohub-neon transition-colors">
                          {link.number}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

            {/* Bottom Footer in Menu */}
            <div className="pl-8 lg:pl-24 pb-8 pt-12 mt-auto text-slate-500 text-sm font-medium z-10 relative">
              <div className="flex items-center gap-2 mb-2">
                <Activity size={20} className="text-sohub-neon" />
                <span className="font-expanded text-white tracking-widest uppercase">MediSense AI</span>
              </div>
              Copyright © 2026
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
