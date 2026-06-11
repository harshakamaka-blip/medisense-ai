import React, { useState } from 'react';
import { Search, Pill, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const MedicineInfo = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    
    try {
      const response = await axios.post('http://localhost:8000/api/medicine', {
        query: query
      });
      setResult(response.data);
    } catch (error) {
      console.error("Medicine search failed, using fallback:", error);
      // Fallback
      setResult({
        name: query.toUpperCase(),
        genericName: "Paracetamol / Acetaminophen (MOCK)",
        uses: ["Pain relief", "Fever reduction", "Headache"],
        sideEffects: ["Nausea", "Stomach pain", "Loss of appetite", "Dark urine (rare)"],
        warnings: "Do not exceed the recommended dose. Taking too much paracetamol can cause serious liver damage. Do not use with other medicines containing paracetamol.",
        pregnancy: "Generally considered safe during pregnancy when used as directed, but consult your doctor."
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Medicine Information</h1>
        <p className="text-slate-600 dark:text-slate-400">Search for any medication to quickly understand its uses, side effects, and precautions.</p>
      </div>

      <div className="max-w-2xl mx-auto mb-12">
        <form onSubmit={handleSearch} className="relative flex items-center shadow-lg rounded-full">
          <div className="absolute left-4 text-slate-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicine name (e.g., 'Tylenol', 'Amoxicillin')..."
            className="w-full bg-white dark:bg-navy-800 border-2 border-transparent focus:border-medical-500 rounded-full py-4 pl-12 pr-32 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!query.trim() || isSearching}
            className="absolute right-2 px-6 py-2 bg-medical-500 hover:bg-medical-600 text-white rounded-full font-semibold transition-colors disabled:opacity-50"
          >
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-medical-500 to-blue-500 p-6 text-white flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
              <Pill size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{result.name}</h2>
              <p className="text-medical-100">{result.genericName}</p>
            </div>
          </div>

          <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white mb-3">
                  <CheckCircle className="text-emerald-500" size={20} /> Primary Uses
                </h3>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                  {result.uses.map((use, i) => <li key={i}>{use}</li>)}
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white mb-3">
                  <Info className="text-blue-500" size={20} /> Pregnancy & Nursing
                </h3>
                <p className="text-slate-600 dark:text-slate-300">{result.pregnancy}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white mb-3">
                  <AlertTriangle className="text-amber-500" size={20} /> Common Side Effects
                </h3>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                  {result.sideEffects.map((effect, i) => <li key={i}>{effect}</li>)}
                </ul>
              </div>

              <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800/30 rounded-xl">
                <h3 className="flex items-center gap-2 font-semibold text-rose-800 dark:text-rose-200 mb-2">
                  <AlertTriangle size={18} /> Important Warnings
                </h3>
                <p className="text-sm text-rose-700 dark:text-rose-300 leading-relaxed">{result.warnings}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MedicineInfo;
