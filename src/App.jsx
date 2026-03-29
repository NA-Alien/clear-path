import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, AlertTriangle, Info, Menu, X } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-50 flex flex-col">
      {/* 1. Sophisticated Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-sky-500 p-1.5 rounded-lg">
              <Map className="text-white" size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight">ClearPath</span>
          </div>
          
          <div className="hidden md:flex gap-8">
            {['map', 'reports', 'about'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize transition-colors ${activeTab === tab ? 'text-sky-400 font-medium' : 'text-slate-400 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* 2. Dynamic Content Area with Framer Motion */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'map' && (
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-3xl font-bold">Accessibility Map</h1>
                    <p className="text-slate-400">Real-time path obstacles in your area.</p>
                  </div>
                  <button className="bg-sky-500 hover:bg-sky-600 px-4 py-2 rounded-xl font-semibold transition-all shadow-lg shadow-sky-500/20">
                    Report Obstacle
                  </button>
                </div>
                
                {/* Visual Placeholder for the Map */}
                <div className="aspect-video bg-slate-900 rounded-3xl border border-slate-800 flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                  <div className="text-center z-10">
                    <Map size={48} className="mx-auto mb-4 text-slate-700 group-hover:text-sky-500 transition-colors" />
                    <p className="text-slate-500 font-medium">Interactive Map Engine Loading...</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 border-l-4 border-l-amber-500">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="text-amber-500" size={18} />
                    <span className="font-bold">Broken Elevator</span>
                  </div>
                  <p className="text-slate-400 text-sm">Elevator out of service at 5th Ave Station. Reported 12 mins ago.</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Social Impact Footer */}
      <footer className="p-8 border-t border-slate-900 text-center text-slate-500 text-sm">
        Built for Accessibility Awareness &bull; 2026 Social Impact Project
      </footer>
    </div>
  );
}

export default App;