import React from 'react';

export default function Sidebar({ reports, activeFilter, onFilterChange }) {
  const categories = ['All', 'Construction', 'Road Closure', 'Hazard', 'Event'];

  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
          Live Reports
        </h2>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange(cat)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${
                activeFilter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {reports.length === 0 ? (
          <p className="text-center text-slate-400 text-xs mt-10 italic">No reports found.</p>
        ) : (
          reports.map((report) => (
            <div 
              key={report.id} 
              className="p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:border-blue-200 transition-colors group"
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[10px] font-black uppercase tracking-tighter ${report.type === 'Current Location' ? 'text-green-600' : 'text-blue-600'}`}>
                  {report.type}
                </span>
                <span className="text-[10px] text-slate-400">{report.time}</span>
              </div>
              <p className="text-sm font-bold text-slate-800 truncate">{report.loc}</p>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}