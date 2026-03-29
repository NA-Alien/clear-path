import { Map as MapIcon, Activity, Plus } from 'lucide-react';

export default function Header({ onNewReport }) {
  return (
    <nav className="h-16 border-b border-white/5 flex items-center px-6 justify-between bg-slate-900/40 backdrop-blur-xl sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-tr from-sky-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20">
          <MapIcon size={20} className="text-white" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold tracking-tight leading-none">ClearPath</span>
          <span className="text-[10px] text-sky-500 font-mono uppercase tracking-widest mt-1">v1.0.4 - Live</span>
        </div>
      </div>
      
      <button 
        onClick={onNewReport}
        className="flex items-center gap-2 bg-sky-500 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-sky-400 transition-all active:scale-95 shadow-xl shadow-sky-500/20"
      >
        <Plus size={18} /> <span>New Report</span>
      </button>
    </nav>
  );
}