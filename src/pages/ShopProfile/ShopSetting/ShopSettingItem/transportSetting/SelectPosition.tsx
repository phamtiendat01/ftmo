import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import "leaflet/dist/leaflet.css";
import { useState } from 'react';
import { LatLngExpression } from 'leaflet';

interface LatLng {
  lat: number;
  lng: number;
}

interface LocationProps{
  setGetLocation: (latlng: { lat: number; lng: number }) => void;
}

function LocationMarker({
  onSelect,
}: {
  onSelect: (latlng: { lat: number; lng: number }) => void;
}) {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelect(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>
        Vị trí bạn chọn: <br />
        {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
      </Popup>
    </Marker>
  );
}

const SelectPosition = (props: LocationProps) => {

  const {setGetLocation} = props

  const defaultCenter: LatLngExpression = [10.7769, 106.7009]; // Ví dụ: TP.HCM
  const [selected, setSelected] = useState<{ lat: number; lng: number } | null>(null);

  const ComponentResize = () => {
      const map = useMap();

      setTimeout(() => {
          map.invalidateSize();
      }, 0);

      return null;
  };

  return(
    <div>
      <MapContainer center={defaultCenter} zoom={13} scrollWheelZoom={true} 
        style={{
          height: '250px',
          width: '250px',
          position: 'absolute',
          top: 0,
          right: '-274px'
        }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker onSelect={(latlng) => setGetLocation(latlng)} />
      </MapContainer>
    </div>
  )
}

export default SelectPosition