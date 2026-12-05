import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L, { DivIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Filter, ArrowUpDown, Locate, Star, Wind } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { AFR } from '../images';
import { LIEUX } from '../data';

function makePin(active: boolean, price: number): DivIcon {
  const html = `
    <div style="transform: translate(-50%, -100%); display: flex; flex-direction: column; align-items: center;">
      <div style="
        background: ${active ? '#053b1c' : '#ffffff'};
        color: ${active ? '#ffffff' : '#053b1c'};
        border: 1px solid ${active ? '#053b1c' : '#e5e7eb'};
        font-family: 'Satoshi', system-ui, sans-serif;
        font-size: 13px;
        font-weight: 700;
        padding: 5px 11px;
        border-radius: 9999px;
        box-shadow: 0 6px 18px -6px rgba(0,0,0,0.35);
        white-space: nowrap;
      ">${(price / 1000).toFixed(0)}k</div>
      <div style="
        width: 0; height: 0;
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top: 8px solid ${active ? '#053b1c' : '#ffffff'};
        margin-top: -1px;
      "></div>
    </div>`;
  return L.divIcon({
    html,
    className: 'voyage-pin',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], Math.max(map.getZoom(), 5), { duration: 0.8 });
  }, [lat, lng, map]);
  return null;
}

export default function CarteScreen() {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<string>(LIEUX[0].id);
  const active = useMemo(() => LIEUX.find((l) => l.id === activeId)!, [activeId]);
  const cardsRef = useRef<HTMLDivElement>(null);

  // Centre la carte sur l'Afrique au montage
  const initialCenter: [number, number] = [5, 18];

  useEffect(() => {
    // Scroll horizontal vers la carte active
    const el = cardsRef.current?.querySelector(`[data-id="${activeId}"]`) as HTMLElement | null;
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [activeId]);

  return (
    <div className="relative h-[calc(100dvh-8rem)] lg:h-[calc(100dvh-4rem)] flex flex-col lg:flex-row-reverse">
      {/* Carte Leaflet réelle */}
      <div className="relative flex-1 overflow-hidden">
        <MapContainer
          center={initialCenter}
          zoom={3}
          minZoom={2}
          maxZoom={12}
          scrollWheelZoom
          worldCopyJump
          className="absolute inset-0 w-full h-full"
          zoomControl={false}
        >
          <TileLayer
            attribution='Tiles &copy; Esri &mdash; Esri, HERE, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap contributors'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
          />
          {LIEUX.map((l) => (
            <Marker
              key={l.id}
              position={[l.lat, l.lng]}
              icon={makePin(l.id === activeId, l.pricePerNight)}
              eventHandlers={{
                click: () => setActiveId(l.id),
              }}
              zIndexOffset={l.id === activeId ? 1000 : 0}
            >
              <Popup closeButton={false}>
                <div className="min-w-[180px]">
                  <div className="font-bold text-[15px] text-gg-ink">{l.name}</div>
                  <div className="text-[11px] text-stone-500">{l.region}, {l.country}</div>
                  <button
                    onClick={() => navigate(`/voyage-loisirs/lieu/${l.id}`)}
                    className="mt-2 w-full h-9 rounded-full bg-gg-green text-white text-xs font-bold"
                  >
                    Voir la fiche
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
          <FlyTo lat={active.lat} lng={active.lng} />
        </MapContainer>

        {/* Top controls — glass */}
        <div className="absolute top-3 left-3 right-3 flex items-center gap-2 z-[500]">
          <button onClick={() => navigate('/voyage-loisirs/recherche')} className="h-10 px-4 rounded-full bg-white shadow-md border border-gg-line text-[14px] font-bold text-gg-forest inline-flex items-center gap-1.5">
            <Filter className="w-4 h-4" /> Filtres
          </button>
          <button className="h-10 px-4 rounded-full bg-white shadow-md border border-gg-line text-[14px] font-bold text-gg-forest inline-flex items-center gap-1.5">
            <ArrowUpDown className="w-4 h-4" /> Trier
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => navigate('/voyage-loisirs/recherche')}
              className="hidden sm:inline-flex h-10 px-4 items-center rounded-full bg-gg-green text-white shadow-md text-[14px] font-bold"
            >
              Rechercher dans cette zone
            </button>
            <button aria-label="Ma position" className="w-10 h-10 rounded-full bg-white shadow-md border border-gg-line text-gg-forest flex items-center justify-center">
              <Locate className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom carousel of cards */}
      <div className="flex-shrink-0 bg-white pt-4 pb-3 px-1 sm:px-2 z-[500] border-t border-gg-line lg:border-t-0 lg:border-r lg:w-[440px] lg:overflow-y-auto">
        <div className="px-4 mb-2 flex items-center justify-between">
          <div className="text-[20px] font-bold tracking-[-0.02em] text-gg-forest">
            {LIEUX.length} lieux <em className="font-gg-serif italic font-normal">autour de l’Afrique</em>
          </div>
        </div>
        <div ref={cardsRef} className="gg-rail flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible px-4 pb-1 snap-x scroll-smooth">
          {LIEUX.map((l) => {
            const isActive = l.id === activeId;
            return (
              <button
                key={l.id}
                data-id={l.id}
                onClick={() => {
                  if (isActive) navigate(`/voyage-loisirs/lieu/${l.id}`);
                  else setActiveId(l.id);
                }}
                className={`flex-shrink-0 snap-start w-72 lg:w-full rounded-[12px] overflow-hidden border bg-white text-left transition ${
                  isActive ? 'border-gg-green ring-2 ring-gg-mint shadow-md' : 'border-gg-line hover:border-gg-forest/40'
                }`}
              >
                <div className="flex">
                  <div className="relative w-24 h-24 lg:w-28 lg:h-28 flex-shrink-0 bg-gg-mist">
                    <ImageWithFallback src={AFR[l.hero]} alt={l.name} className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-3">
                    <div className="flex items-center gap-1 text-[11px] text-stone-500">
                      <MapPin className="w-3 h-3" /> {l.country}
                    </div>
                    <div className="mt-0.5 font-bold text-[15px] text-gg-ink truncate">{l.name}</div>
                    <div className="mt-1 flex items-center gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 text-stone-700">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {l.rating}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gg-green">
                        <Wind className="w-3 h-3" /> Calme {l.calmLevel}/5
                      </span>
                    </div>
                    <div className="mt-1 text-[12px]">
                      <span className="text-stone-500">dès </span><span className="font-bold">{l.pricePerNight.toLocaleString('fr-FR')} FCFA</span>
                      <span className="text-stone-500"> / nuit</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
