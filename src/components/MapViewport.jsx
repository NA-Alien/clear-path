import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function MapEvents({ onMapClick, isPicking }) {
  useMapEvents({
    click(e) {
      if (isPicking) onMapClick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 15);
  }, [center, map]);
  return null;
}

export default function MapViewport({ reports, center, onMapClick, isPicking, tempCoords }) {
  return (
    <div className="h-full w-full">
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MapController center={center} />
        <MapEvents onMapClick={onMapClick} isPicking={isPicking} />

        {reports.map((report) => (
          <Marker key={report.id} position={report.coords}>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-slate-900">{report.type}</h3>
                <p className="text-xs text-slate-600">{report.loc}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {tempCoords && <Marker position={tempCoords} opacity={0.6} />}
      </MapContainer>
    </div>
  );
}