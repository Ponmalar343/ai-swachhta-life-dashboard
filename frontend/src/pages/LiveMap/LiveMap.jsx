import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function LiveMap() {
  const [hotspots, setHotspots] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/hotspots")
      .then((res) => res.json())
      .then((data) => setHotspots(data.hotspots))
      .catch((err) => console.log(err));
  }, []);

  return (
    <MapContainer
      center={[13.0827, 80.2707]}
      zoom={12}
      style={{ height: "100vh", width: "100%" }}
    >
      {/* Base map */}
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* Hotspot markers */}
      {hotspots.map((h, index) => (
        <Marker
          key={index}
          position={[h.lat, h.lng]}
        >
          <Popup>
            🔥 Hotspot Cluster: {h.cluster}
            <br />
            Type: Waste Risk Zone
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default LiveMap;