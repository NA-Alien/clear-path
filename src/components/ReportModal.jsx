import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function ReportModal({ isOpen, onClose, onSubmit }) {
  const [locText, setLocText] = useState('');
  const [type, setType] = useState('Construction');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">New Incident Report</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full"><X size={20} /></button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit({ type, loc: locText }); setLocText(''); }}>
          <div className="space-y-4">
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="Construction">Construction Area</option>
              <option value="Elevator Fault">Broken Elevator/Lift</option>
              <option value="Sidewalk Block">Sidewalk Blocked</option>
            </select>
            
            <input 
              type="text" 
              placeholder="Where is this happening?" 
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-sky-500"
              value={locText}
              onChange={(e) => setLocText(e.target.value)}
              required
            />
            
            <button type="submit" className="w-full bg-sky-500 hover:bg-sky-400 py-3 rounded-xl font-bold shadow-lg transition-all">
              Broadcast Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}