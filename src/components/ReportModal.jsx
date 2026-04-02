import React, { useState } from 'react';

export default function ReportModal({ isOpen, onClose, onSubmit, selectedCoords }) {
  const [type, setType] = useState('Construction');

  if (!isOpen) return null;

  return (
    /* The container is now invisible to clicks (pointer-events-none) */
    <div className="fixed inset-0 z-[999] flex items-end justify-start p-6 pointer-events-none">
      
      {/* The actual card is visible to clicks (pointer-events-auto) */}
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-10 duration-300 pointer-events-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">New Report</h2>
              <p className="text-xs text-slate-500">Click the map to set location</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <form 
            onSubmit={(e) => { 
              e.preventDefault(); 
              if (!selectedCoords) return;
              onSubmit({ type }); 
            }} 
            className="space-y-4"
          >
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Type</label>
              <select 
                value={type} 
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer"
              >
                <option value="Construction">Construction</option>
                <option value="Road Closure">Road Closure</option>
                <option value="Hazard">Hazard</option>
                <option value="Event">Event</option>
              </select>
            </div>

            <div className={`p-3 rounded-xl border transition-all ${selectedCoords ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200 animate-pulse'}`}>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${selectedCoords ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                <span className="text-[11px] font-bold text-slate-600 truncate">
                  {selectedCoords 
                    ? `COORD: ${selectedCoords[0].toFixed(4)}, ${selectedCoords[1].toFixed(4)}` 
                    : 'AWAITING PINPOINT...'}
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl text-xs transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={!selectedCoords}
                className={`flex-[2] font-bold py-3 rounded-xl text-xs shadow-lg transition-all active:scale-[0.95] ${
                  selectedCoords 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                Confirm Placement
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}