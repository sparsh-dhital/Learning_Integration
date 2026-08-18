import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default Leaflet marker icon issues in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Helper to auto-center the map when the bus moves
function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center.lat !== 0) map.setView([center.lat, center.lng], 15);
  }, [center, map]);
  return null;
}

export default function BusMap({ bus }) {
  const position = [
    bus.currentLocation.lat || 16.441,
    bus.currentLocation.lng || 80.505,
  ];

  return (
    <MapContainer
      center={position}
      zoom={13}
      className="h-[400px] w-full rounded-2xl border border-zinc-200 dark:border-zinc-800"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {bus.currentLocation.lat !== 0 && (
        <Marker position={position}>
          <Popup>
            <div className="font-bold text-sm">{bus.busNumber}</div>
            <div className="text-xs">Route: {bus.route}</div>
          </Popup>
        </Marker>
      )}

      <MapUpdater center={bus.currentLocation} />
    </MapContainer>
  );
}