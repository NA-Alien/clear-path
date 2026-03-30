import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- LEAFLET ICON FIX ---
// This is required because Vite sometimes loses the track of default Leaflet icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

// --- MAP CONTROLLER ---
// This sub-component listens for 'center' changes and glides the map
function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 15, {
        animate: true,
        duration: 1.5
      });
    }
  }, [center, map]);
  return null;
}

// --- MAIN COMPONENT ---
export default function MapViewport({ reports, center }) {
  return (
    <div className="h-full w-full bg-slate-900">
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false} // We can hide default zoom for a cleaner UI
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* This component handles the "Flying" animation when a new report is added */}
        <MapController center={center} />

        {/* Map through the reports passed from App.jsx and drop pins */}
        {reports.map((report) => (
          <Marker key={report.id} position={report.coords}>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-slate-900">{report.type}</h3>
                <p className="text-xs text-slate-600">{report.loc}</p>
                <p className="text-[10px] mt-1 text-sky-600 font-semibold uppercase">{report.status}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}