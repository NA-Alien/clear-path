import { AlertTriangle, Clock } from 'lucide-react';

export default function Sidebar({ reports }) {
  return (
    <aside className="w-full md:w-80 border-r border-white/5 bg-slate-900/20 p-6 space-y-6 overflow-y-auto">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Live Incident Feed</h2>
      <div className="space-y-4">
        {reports.map(report => (
          <div key={report.id} className="group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-sky-500/30 hover:bg-white/[0.07] transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className={`w-2 h-2 rounded-full mt-1.5 ${report.status === 'critical' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                <Clock size={10} /> {report.time}
              </div>
            </div>
            <h3 className="font-bold text-sm group-hover:text-sky-400 transition-colors">{report.type} Fault</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{report.loc}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}