import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function LocationMarker({ position, setPosition }) {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
    locationfound(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  useEffect(() => {
    if (position) {
      map.flyTo(position, map.getZoom());
    }
  }, [position, map]);

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

const LocationPicker = ({ onLocationChange }) => {
  const [position, setPosition] = useState(null); // Default null
  const [userLocationLoaded, setUserLocationLoaded] = useState(false);

  // Default center (Casablanca, Morocco)
  const defaultCenter = [33.5731, -7.5898];

  useEffect(() => {
    // Try to get user location on mount
    if (navigator.geolocation && !userLocationLoaded) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const newPos = { lat: latitude, lng: longitude };
          setPosition(newPos);
          setUserLocationLoaded(true);
          onLocationChange(newPos);
        },
        (err) => {
          console.log("Could not get location", err);
          // Don't set position, let user click. Map stays at default center.
          setUserLocationLoaded(true); 
        },
        { enableHighAccuracy: true }
      );
    }
  }, [userLocationLoaded, onLocationChange]);

  const handlePositionChange = (latlng) => {
    setPosition(latlng);
    onLocationChange(latlng);
  };

  return (
    <div className="location-picker-container">
      <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        📍 اضغط على الخريطة لتحديد موقعك بدقة:
      </div>
      <div style={{ 
        height: '250px', 
        width: '100%', 
        marginBottom: '1rem', 
        borderRadius: '0.75rem', 
        overflow: 'hidden', 
        border: '2px solid var(--border)',
        position: 'relative',
        zIndex: 0 
      }}>
        <MapContainer 
          center={defaultCenter} 
          zoom={10} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker position={position} setPosition={handlePositionChange} />
        </MapContainer>
      </div>
    </div>
  );
};

export default LocationPicker;
