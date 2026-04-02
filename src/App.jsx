import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ReportModal from './components/ReportModal';
import MapViewport from './components/MapViewport';
import BootScreen from './components/BootScreen';

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [userCoords, setUserCoords] = useState([32.6400, -117.0842]);
  const [tempCoords, setTempCoords] = useState(null); 
  const [reports, setReports] = useState([
    { id: 'initial', type: 'System', loc: 'Syncing GPS...', coords: [32.6400, -117.0842], time: 'Now', status: 'active' }
  ]);

  // 1. Live Geolocation Effect
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const crds = [pos.coords.latitude, pos.coords.longitude];
        setUserCoords(crds);
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${crds[0]}&lon=${crds[1]}`);
          const data = await res.json();
          const name = data.display_name ? (data.display_name.split(',')[0] + ", " + data.display_name.split(',')[1]) : "Current Location";
          
          setReports(prev => {
            if (prev.some(r => r.id === 'user-pos')) return prev;
            return [{ id: 'user-pos', type: 'Current Location', loc: name, coords: crds, time: 'Live', status: 'active' }, ...prev.filter(r => r.id !== 'initial')];
          });
        } catch (err) { 
          console.error("Location error:", err); 
        }
      });
    }
  }, []);

  // 2. Handle adding new pinpointed reports
  const handleAddReport = async (formValues) => {
    if (!tempCoords) return;
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${tempCoords[0]}&lon=${tempCoords[1]}`);
      const data = await res.json();
      const name = data.display_name ? (data.display_name.split(',')[0] + ", " + data.display_name.split(',')[1]) : "Pinned Location";

      const newReport = {
        id: Date.now(),
        type: formValues.type,
        loc: name,
        coords: tempCoords,
        time: 'Just now',
        status: 'warning'
      };

      setReports(prev => [newReport, ...prev]);
      setTempCoords(null);
      setIsModalOpen(false);
    } catch (error) { 
      setIsModalOpen(false); 
    }
  };

  const filteredReports = reports.filter(r => 
    filter === 'All' || r.type === filter || r.type === 'Current Location'
  );

  return (
    <>
      {isBooting ? (
        <BootScreen onComplete={() => setIsBooting(false)} />
      ) : (
        <div className="h-screen w-screen bg-slate-50 text-slate-900 flex flex-col overflow-hidden font-sans">
          <ReportModal 
            isOpen={isModalOpen} 
            onClose={() => { setIsModalOpen(false); setTempCoords(null); }} 
            onSubmit={handleAddReport}
            selectedCoords={tempCoords}
          />
          
          <Header onNewReport={() => setIsModalOpen(true)} />

          <div className="flex flex-1 overflow-hidden">
            <Sidebar 
              reports={filteredReports} 
              activeFilter={filter}
              onFilterChange={setFilter}
            />
            
            <main className="flex-1 p-4 md:p-6 relative bg-slate-100">
              <div className="w-full h-full rounded-[2rem] border border-slate-200 overflow-hidden shadow-xl bg-white">
                <MapViewport 
                  reports={filteredReports} 
                  center={userCoords} 
                  isPicking={isModalOpen}
                  onMapClick={setTempCoords}
                  tempCoords={tempCoords}
                />
              </div>
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;