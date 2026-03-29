import { motion } from 'framer-motion';
import { X, AlertCircle, Construction, HardHat } from 'lucide-react';

export default function ReportModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Report Obstacle</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-400 block mb-2">Issue Category</label>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center gap-2 p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-sky-500 transition-all text-sm">
                <Construction size={16} className="text-amber-500" /> Construction
              </button>
              <button className="flex items-center gap-2 p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-sky-500 transition-all text-sm">
                <AlertCircle size={16} className="text-red-500" /> Broken Lift
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-400 block mb-2">Location Notes</label>
            <textarea 
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-sky-500 outline-none h-24"
              placeholder="E.g., North entrance elevator is out of service..."
            />
          </div>

          <button className="w-full bg-sky-500 py-3 rounded-xl font-bold hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20">
            Submit Live Report
          </button>
        </div>
      </motion.div>
    </div>
  );
}