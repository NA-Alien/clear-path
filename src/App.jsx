import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ReportModal from './components/ReportModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reports] = useState([
    { id: 1, type: 'Elevator', loc: '7th St Station', time: '2m ago', status: 'critical' },
    { id: 2, type: 'Construction', loc: 'Broadway Ave', time: '15m ago', status: 'warning' },
  ]);

  return (
    // This div ensures the app takes up the WHOLE screen and doesn't scroll weirdly
    <div className="h-screen w-screen bg-slate-950 text-slate-50 flex flex-col overflow-hidden">
      
      <ReportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Header onNewReport={() => setIsModalOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar stays on the left */}
        <Sidebar reports={reports} />

        {/* Main Content Area stays in the middle/right */}
        <main className="flex-1 bg-[#020617] p-6 relative">
          <div className="w-full h-full rounded-[2.5rem] border border-white/5 bg-slate-900/20 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-400">Map Engine Active</h2>
              <p className="text-slate-600 text-sm">Waiting for coordinate uplink...</p>
            </div>
          </div>
        </main>
      </div>
      
    </div>
  );
}

export default App;