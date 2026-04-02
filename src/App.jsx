import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ReportModal from './components/ReportModal';
import MapViewport from './components/MapViewport';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userCoords, setUserCoords] = useState([32.6400, -117.0842]);
  const [reports, setReports] = useState([
    { id: 'initial', type: 'System', loc: 'Awaiting GPS...', coords: [32.6400, -117.0842], time: 'Now', status: 'active' }
  ]);

  // 1. Get User Coordinates and Reverse Geocode the name on startup
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const crds = [pos.coords.latitude, pos.coords.longitude];
        setUserCoords(crds);

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${crds[0]}&lon=${crds[1]}`
          );
          const data = await res.json();
          // Shorten the address for the UI
          const name = data.display_name.split(',')[0] + ", " + data.display_name.split(',')[1];

          setReports(prev => {
            // FIX: Check if we already added the 'user-pos' to prevent duplicates
            const alreadyExists = prev.some(r => r.id === 'user-pos');
            if (alreadyExists) return prev;

            return [{
              id: 'user-pos',
              type: 'Current Location',
              loc: name,
              coords: crds,
              time: 'Live',
              status: 'active'
            }, ...prev.filter(r => r.id !== 'initial')];
          });
          
        } catch (err) {
          console.error("Name lookup failed", err);
        }
      });
    }
  }, []);

  // 2. Handle New Reports with Geocoding
  const handleAddReport = async (formValues) => {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(formValues.loc)}`;
      const response = await fetch(url);
      const data = await response.json();

      let finalCoords = userCoords; 
      if (data && data.length > 0) {
        finalCoords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
      }

      const newReport = {
        id: Date.now(),
        type: formValues.type,
        loc: formValues.loc,
        coords: finalCoords,
        time: 'Just now',
        status: 'warning'
      };

      setReports(prevReports => [newReport, ...prevReports]);
      setUserCoords(finalCoords); // Move map to new report
      setIsModalOpen(false);
    } catch (error) {
      console.error("Geocoding failed:", error);
      setIsModalOpen(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-[#020617] text-slate-50 flex flex-col overflow-hidden font-sans">
      <ReportModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddReport} 
      />
      
      <Header onNewReport={() => setIsModalOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar reports={reports} />
        
        <main className="flex-1 p-4 md:p-6 relative bg-[#020617]">
          <div className="w-full h-full rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl bg-slate-900">
            <MapViewport reports={reports} center={userCoords} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;