import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import marker from '../../assets/property/epiisod-marker.svg';
import { ICON_SRC, type IconName } from '../Icon';
import { PROPERTY, type PlaceCategory } from './propertyData';

/**
 * Map tiles: OpenStreetMap's standard tiles (softened in CSS to sit calmly under the
 * markers), which need no key. OSM's servers are for light use only: for production
 * traffic, switch to a provider with a key (MapTiler, Stadia, or Google Maps as on the live site).
 */
const TILES = {
  url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};
const HOME_ZOOM = 13.5;
const PLACE_ZOOM = 16;

/**
 * Leaflet's wheel zoom, for trackpad pinches only: Chrome and Firefox report a pinch as a
 * wheel event with Ctrl held. A plain wheel or two-finger scroll is left to scroll the page.
 */
// Leaflet's typings don't declare the handler class, though it's there at runtime
const WheelZoom = (
  L.Map as unknown as {
    ScrollWheelZoom: typeof L.Handler & { prototype: { _onWheelScroll: (e: WheelEvent) => void } };
  }
).ScrollWheelZoom;
const PinchZoom = WheelZoom.extend({
  _onWheelScroll(this: unknown, e: WheelEvent) {
    if (!e.ctrlKey) return;
    WheelZoom.prototype._onWheelScroll.call(this, e);
  },
});

export type MapPlace = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  category: PlaceCategory;
  categoryLabel: string;
  icon: IconName;
  metres: number;
  distance: string;
};

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const icon = (name: IconName, size: number) =>
  // Double quotes (as &quot;): inlined SVGs are data URIs with single quotes in them
  `<span class="icon" style="--icon-size:${size}px;--icon-src:url(&quot;${ICON_SRC[name]}&quot;)"></span>`;

/** Figma: the place's card (77:8007): category and distance, name, address, Directions */
const cardHtml = (p: MapPlace) => {
  const directions = `https://www.google.com/maps/dir/?api=1&origin=${PROPERTY.center.lat},${PROPERTY.center.lng}&destination=${p.lat},${p.lng}&travelmode=walking`;
  return `
    <p class="v3-mapcard__meta"><span>${icon(p.icon, 12)}${escape(p.categoryLabel)}</span><span>${icon('path', 12)}${escape(p.distance)}</span></p>
    <p class="v3-mapcard__name">${escape(p.name)}</p>
    <p class="v3-mapcard__address">${escape(p.address)}</p>
    <a class="v3-mapcard__link" href="${directions}" target="_blank" rel="noopener">Directions</a>`;
};

/**
 * The neighbourhood map (Leaflet): the EPIISOD marker with the property's card, and a
 * marker per place (mahogany circles with the category icon; the chosen one in lemon, with
 * its card). Drag to move; zoom with the buttons (top right), a pinch (trackpad or touch)
 * or a double-click; the crosshair goes back to the property. The wheel scrolls the page.
 */
export default function PlaceMap({
  places,
  selected,
  onSelect,
}: {
  places: MapPlace[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef(new Map<string, L.Marker>());
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  // The map, the property's marker and the zoom buttons, once
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const map = L.map(host, {
      center: [PROPERTY.center.lat, PROPERTY.center.lng],
      zoom: HOME_ZOOM,
      zoomControl: false,
      scrollWheelZoom: false,
      // Pinches zoom in small steps; the buttons a whole level
      zoomSnap: 0.25,
      zoomDelta: 1,
      wheelPxPerZoomLevel: 40,
      wheelDebounceTime: 30,
    });

    // Trackpad pinch (Chrome, Firefox): Leaflet's own wheel zoom, around the pointer
    map.addHandler('pinchZoom', PinchZoom);
    (map as L.Map & { pinchZoom: L.Handler }).pinchZoom.enable();

    // Safari reports a pinch as gesture events: follow it, one animated zoom at a time
    type GestureEvt = Event & { scale: number; clientX: number; clientY: number };
    let gestureStart = 0;
    let gestureTarget = 0;
    let gesturePoint = L.point(0, 0);
    let gestureTimer = 0;
    const clampZoom = (z: number) => Math.min(map.getMaxZoom(), Math.max(map.getMinZoom(), z));
    const applyGesture = () => {
      gestureTimer = 0;
      if (Math.abs(gestureTarget - map.getZoom()) > 0.05) map.setZoomAround(gesturePoint, gestureTarget, { animate: true });
    };
    const onGestureStart = (e: Event) => {
      e.preventDefault();
      gestureStart = map.getZoom();
    };
    const onGestureChange = (e: Event) => {
      const g = e as GestureEvt;
      e.preventDefault();
      const r = host.getBoundingClientRect();
      gesturePoint = L.point(g.clientX - r.left, g.clientY - r.top);
      gestureTarget = clampZoom(gestureStart + Math.log2(g.scale));
      if (!gestureTimer) gestureTimer = window.setTimeout(applyGesture, 90);
    };
    host.addEventListener('gesturestart', onGestureStart);
    host.addEventListener('gesturechange', onGestureChange);
    L.tileLayer(TILES.url, { attribution: TILES.attribution, maxZoom: 19 }).addTo(map);

    // Figma: controls (77:9918): zoom in, zoom out, back to the property
    const Controls = L.Control.extend({
      onAdd() {
        const el = L.DomUtil.create('div', 'v3-mapctl');
        el.innerHTML = `
          <button type="button" data-act="in" aria-label="Zoom in">${icon('plus', 24)}</button>
          <button type="button" data-act="out" aria-label="Zoom out">${icon('minus', 24)}</button>
          <button type="button" data-act="home" aria-label="Back to EPIISOD">${icon('crosshair', 24)}</button>`;
        L.DomEvent.disableClickPropagation(el);
        el.addEventListener('click', (e) => {
          const act = (e.target as HTMLElement).closest('button')?.dataset.act;
          if (act === 'in') map.zoomIn();
          if (act === 'out') map.zoomOut();
          if (act === 'home') {
            selectRef.current(null);
            map.flyTo([PROPERTY.center.lat, PROPERTY.center.lng], HOME_ZOOM, { duration: 0.8 });
          }
        });
        return el;
      },
    });
    new Controls({ position: 'topright' }).addTo(map);

    // The EPIISOD marker with the property's card above it (hidden while a place's card is open)
    L.marker([PROPERTY.center.lat, PROPERTY.center.lng], {
      title: `${PROPERTY.brand} ${PROPERTY.place}`,
      keyboard: false,
      zIndexOffset: 1000,
      icon: L.divIcon({
        className: 'v3-maphome',
        iconSize: [0, 0],
        html: `
          <div class="v3-maphome__card">
            <p class="v3-maphome__name">${escape(PROPERTY.brand)} ${escape(PROPERTY.place)}</p>
            <p class="v3-maphome__address">${escape(PROPERTY.street)}</p>
          </div>
          <img class="v3-maphome__mark" src="${marker}" width="80" height="80" alt="" />`,
      }),
    })
      .on('click', () => {
        selectRef.current(null);
        map.flyTo([PROPERTY.center.lat, PROPERTY.center.lng], Math.max(map.getZoom(), PLACE_ZOOM - 1), { duration: 0.8 });
      })
      .addTo(map);

    layerRef.current = L.layerGroup().addTo(map);
    map.on('popupclose', () => host.classList.remove('has-card'));
    map.on('popupopen', () => host.classList.add('has-card'));
    mapRef.current = map;
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(host);
    return () => {
      ro.disconnect();
      window.clearTimeout(gestureTimer);
      host.removeEventListener('gesturestart', onGestureStart);
      host.removeEventListener('gesturechange', onGestureChange);
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // A marker per place shown
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.clearLayers();
    markersRef.current.clear();
    for (const p of places) {
      const m = L.marker([p.lat, p.lng], {
        title: p.name,
        icon: L.divIcon({
          className: 'v3-mapmarker',
          html: icon(p.icon, 20),
          iconSize: [44, 44],
          iconAnchor: [22, 22],
          popupAnchor: [0, -26],
        }),
      }).bindPopup(cardHtml(p), {
        className: 'v3-mapcard',
        maxWidth: 320,
        minWidth: 280,
        closeButton: false,
        autoPanPaddingTopLeft: [420, 140],
        autoPanPaddingBottomRight: [80, 40],
      });
      m.on('click', () => selectRef.current(p.id));
      m.on('popupclose', () => {
        // Closed by clicking the map: nothing is chosen any more
        if (m.getElement()?.classList.contains('is-selected')) selectRef.current(null);
      });
      m.addTo(layer);
      markersRef.current.set(p.id, m);
    }
  }, [places]);

  // The chosen place: lit, centred in view (clear of the finder) and its card open
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m, id) => {
      const on = id === selected;
      m.getElement()?.classList.toggle('is-selected', on);
      m.setZIndexOffset(on ? 2000 : 0);
    });
    const m = selected ? markersRef.current.get(selected) : undefined;
    if (!m) {
      map.closePopup();
      return;
    }
    const zoom = Math.max(map.getZoom(), PLACE_ZOOM - 1);
    // Leave the place right of centre and low enough for its card, clear of the finder
    const target = map.unproject(map.project(m.getLatLng(), zoom).subtract(L.point(160, 100)), zoom);
    map.flyTo(target, zoom, { duration: 0.7 });
    map.once('moveend', () => m.openPopup());
  }, [selected, places]);

  return <div ref={hostRef} className="v3-placemap" role="region" aria-label={`Map of places near ${PROPERTY.brand} ${PROPERTY.place}`} />;
}
