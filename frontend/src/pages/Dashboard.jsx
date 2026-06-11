import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldAlert, HeartPulse, TrendingUp, AlertCircle, FileText, ArrowUpRight, ArrowRight, Shield } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const riskData = [
  { name: 'Mon', risk: 0 },
  { name: 'Tue', risk: 0 },
  { name: 'Wed', risk: 0 },
  { name: 'Thu', risk: 0 },
  { name: 'Fri', risk: 0 },
  { name: 'Sat', risk: 0 },
  { name: 'Sun', risk: 0 },
];

const riskScore = 0;
const pieData = [
  { name: 'Risk', value: riskScore },
  { name: 'Safe', value: 100 - riskScore }
];
const COLORS = ['#3b82f6', '#334155']; // Neon Blue and slate-700

const Dashboard = () => {
  return (
    <div className="min-h-screen relative pt-32 pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-expanded font-bold text-white mb-4 drop-shadow-lg flex items-center gap-4">
              <Activity className="text-sohub-neon" size={40} />
              Health Risk Engine
            </h1>
            <p className="text-slate-300 font-light text-lg">AI-powered analysis of your symptoms, reports, and vital signs.</p>
          </div>
          <div className="bg-medical-500/20 border border-medical-500/30 px-4 py-2 rounded-full flex items-center gap-2 text-medical-200 text-xs font-expanded tracking-widest uppercase">
            <ShieldAlert size={14} /> AI Analysis is Educational Only
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Main Risk Score Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1 glass-panel p-8 rounded-[2rem] border border-white/10 shadow-2xl bg-black/40 backdrop-blur-xl flex flex-col items-center text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6">
              <div className="bg-slate-500/20 text-slate-400 border border-slate-500/30 px-3 py-1 rounded-full text-xs font-expanded tracking-widest uppercase flex items-center gap-1">
                <AlertCircle size={12} /> No Data
              </div>
            </div>

            <h2 className="text-xl font-expanded text-slate-300 w-full text-left mb-6">Current Assessment</h2>
            
            <div className="relative w-48 h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    startAngle={225}
                    endAngle={-45}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-expanded font-bold text-white drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]">{riskScore}</span>
                <span className="text-sm text-slate-400 font-light">/ 100</span>
              </div>
            </div>

            <h3 className="text-2xl font-expanded text-white mb-2">Awaiting Data</h3>
            <p className="text-slate-400 font-light text-sm leading-relaxed mb-6">
              Upload a medical report or use the symptom checker to generate your baseline risk profile.
            </p>
            
            <button className="w-full bg-sohub-neon hover:bg-blue-400 text-white font-expanded font-bold uppercase tracking-widest py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              Start Analysis
            </button>
          </motion.div>

          {/* Trend Chart Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 glass-panel p-8 rounded-[2rem] border border-white/10 shadow-2xl bg-black/40 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-expanded text-white">Risk Trend Analysis</h2>
              <div className="flex items-center gap-2 text-slate-400 bg-slate-500/10 px-3 py-1 rounded-full text-sm font-expanded tracking-widest border border-slate-500/20">
                <TrendingUp size={16} /> 0% this week
              </div>
            </div>

            <div className="flex-grow min-h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#3b82f6' }}
                  />
                  <Area type="monotone" dataKey="risk" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          
          {/* Key Factors Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-8 rounded-[2rem] border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl"
          >
            <h3 className="text-lg font-expanded text-white mb-6 flex items-center gap-3">
              <HeartPulse className="text-rose-500" size={20} /> Contributing Factors
            </h3>
            <div className="flex flex-col items-center justify-center h-40 text-slate-500">
              <p className="font-light">No factors detected.</p>
            </div>
          </motion.div>

          {/* Recommended Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-panel p-8 rounded-[2rem] border border-white/10 shadow-2xl bg-sohub-neon/10 backdrop-blur-xl"
          >
            <h3 className="text-lg font-expanded text-white mb-6 flex items-center gap-3">
              <Shield className="text-sohub-neon" size={20} /> Recommended Actions
            </h3>
            <div className="flex flex-col items-center justify-center h-40 text-slate-500">
              <p className="font-light">Start an assessment first.</p>
            </div>
          </motion.div>

          {/* Daily Medications Tracker */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="glass-panel p-8 rounded-[2rem] border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-expanded text-white flex items-center gap-3">
                <span className="text-xl">💊</span> Daily Meds
              </h3>
            </div>
            <div className="flex flex-col items-center justify-center h-40 text-slate-500">
              <p className="font-light">No medications tracked.</p>
            </div>
          </motion.div>

          {/* Recent Analyzes */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-panel p-8 rounded-[2rem] border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl"
          >
            <h3 className="text-lg font-expanded text-white mb-6 flex items-center gap-3">
              <FileText className="text-sohub-neon" size={20} /> Recent Analysis
            </h3>
            <div className="flex flex-col items-center justify-center h-40 text-slate-500">
              <p className="font-light">No recent analyses.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
