// Winchester Social - Location & Interactive Map
import { getIcon } from './icons.js';

export function initFindUsMap() {
  const mapContainer = document.getElementById('winchesterMapContainer');
  if (!mapContainer) return;

  // Winchester Old St Clement's Surgery coordinates (approx 51.0633, -1.3115 near Bus Station)
  const lat = 51.0633;
  const lng = -1.3115;

  // Check if Leaflet is available in global scope (loaded via CDN)
  if (typeof window.L !== 'undefined') {
    try {
      // If map already initialized, remove old one
      if (window._wccLeafletMap) {
        window._wccLeafletMap.remove();
      }

      const map = window.L.map(mapContainer, {
        center: [lat, lng],
        zoom: 16,
        scrollWheelZoom: false
      });

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // Custom marker icon
      const customIcon = window.L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="background-color: #2E5AA7; color: #F8E6A0; width: 40px; height: 40px; border-radius: 9999px; border: 3px solid #FAFBFD; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(46,90,167,0.35); font-size: 18px;">
            📍
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
      });

      const marker = window.L.marker([lat, lng], { icon: customIcon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: var(--font-body); padding: 5px;">
          <strong style="font-size: 1.1rem; color: #2E5AA7; display: block; margin-bottom: 3px;">Winchester Social</strong>
          <span style="font-size: 0.85rem; color: #4B5A70;">Proposed Hub at former Old St Clement's Surgery</span>
          <div style="font-size: 0.8rem; margin-top: 5px; color: #A85A00; font-weight: 700;">Directly opposite Winchester Bus Station</div>
        </div>
      `).openPopup();

      // Bus Station marker
      window.L.marker([51.0638, -1.3105], {
        icon: window.L.divIcon({
          className: 'bus-pin',
          html: `<div style="background: #FFA62B; color: #10213D; border-radius: 9999px; padding: 4px 10px; font-size: 11px; font-weight: 700; border: 2px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">🚌 Bus Station</div>`,
          iconSize: [92, 26]
        })
      }).addTo(map).bindPopup('Winchester Bus Station (1 minute walk)');

      window._wccLeafletMap = map;
      return;
    } catch (e) {
      console.warn('Leaflet initialization fallback', e);
    }
  }

  // Fallback: Rich SVG Interactive Map
  mapContainer.innerHTML = `
    <div style="position: relative; width: 100%; height: 100%; background: #E9EFE6; border-radius: var(--radius-md); overflow: hidden; display: flex; flex-direction: column;">
      <svg viewBox="0 0 800 450" style="width: 100%; height: 100%; display: block;" xmlns="http://www.w3.org/2000/svg">
        <!-- Background Grids & Parkland -->
        <rect width="800" height="450" fill="#E8EDE4" />
        <path d="M 550,0 Q 620,150 580,300 T 630,450 L 800,450 L 800,0 Z" fill="#DCE6D6" />
        
        <!-- River Itchen Stream -->
        <path d="M 680,0 Q 710,120 670,240 T 730,450" fill="none" stroke="#A9C7DF" stroke-width="26" opacity="0.6" />
        <text x="690" y="200" transform="rotate(70 690,200)" fill="#688FA8" font-size="12" font-family="sans-serif" font-weight="600">River Itchen</text>

        <!-- Street Network -->
        <!-- High Street & Broadway -->
        <line x1="50" y1="280" x2="680" y2="280" stroke="#FAF9F5" stroke-width="24" stroke-linecap="round" />
        <line x1="50" y1="280" x2="680" y2="280" stroke="#D3CDC0" stroke-width="20" stroke-linecap="round" />
        <text x="120" y="285" fill="#5A635D" font-size="13" font-weight="700" font-family="sans-serif">Winchester High Street</text>
        <text x="480" y="285" fill="#5A635D" font-size="12" font-weight="600" font-family="sans-serif">The Broadway</text>

        <!-- St George's Street -->
        <line x1="80" y1="180" x2="520" y2="180" stroke="#FAF9F5" stroke-width="20" stroke-linecap="round" />
        <line x1="80" y1="180" x2="520" y2="180" stroke="#D3CDC0" stroke-width="16" stroke-linecap="round" />
        <text x="110" y="184" fill="#5A635D" font-size="11" font-weight="600" font-family="sans-serif">St George's Street</text>

        <!-- Upper Brook Street / Tanner Street -->
        <line x1="390" y1="70" x2="390" y2="340" stroke="#FAF9F5" stroke-width="22" stroke-linecap="round" />
        <line x1="390" y1="70" x2="390" y2="340" stroke="#D3CDC0" stroke-width="18" stroke-linecap="round" />
        <text x="396" y="120" transform="rotate(90 396,120)" fill="#5A635D" font-size="11" font-weight="600" font-family="sans-serif">Upper Brook Street</text>

        <!-- Walking Trail Connection -->
        <path d="M 390,210 L 470,210" stroke="#FFA62B" stroke-width="3" stroke-dasharray="6,4" />
        <text x="405" y="200" fill="#A85A00" font-size="10" font-weight="700" font-family="sans-serif">1 min walk</text>

        <!-- Landmarks -->
        <!-- Winchester Bus Station -->
        <rect x="470" y="170" width="110" height="75" rx="8" fill="#FFFFFF" stroke="#FFA62B" stroke-width="2.5" />
        <text x="485" y="198" fill="#A85A00" font-size="12" font-weight="800" font-family="sans-serif">BUS STATION</text>
        <text x="485" y="215" fill="#4B5A70" font-size="10" font-family="sans-serif">Regional Hub</text>

        <!-- Winchester Guildhall / Abbey Gardens -->
        <rect x="470" y="320" width="120" height="60" rx="8" fill="#FFFFFF" stroke="#192434" stroke-width="1.5" />
        <text x="485" y="345" fill="#192434" font-size="11" font-weight="700" font-family="sans-serif">Winchester Guildhall</text>
        <text x="485" y="362" fill="#4B5A70" font-size="9" font-family="sans-serif">& Abbey Gardens</text>

        <!-- Winchester Cathedral Precinct -->
        <rect x="150" y="330" width="150" height="70" rx="8" fill="#F8E6A0" stroke="#86C5FF" stroke-width="1.5" />
        <text x="170" y="360" fill="#192434" font-size="12" font-weight="700" font-family="sans-serif">Winchester Cathedral</text>
        <text x="170" y="378" fill="#4B5A70" font-size="10" font-family="sans-serif">(6 mins walk southwest)</text>

        <!-- Proposed Community Centre (Former Old St Clement's Surgery) -->
        <g transform="translate(320, 160)">
          <circle cx="45" cy="45" r="42" fill="#2E5AA7" opacity="0.2">
            <animate attributeName="r" values="36;46;36" dur="3s" repeatCount="indefinite" />
          </circle>
          <rect x="5" y="5" width="80" height="80" rx="14" fill="#2E5AA7" stroke="#FAFBFD" stroke-width="3" filter="drop-shadow(0 8px 16px rgba(46,90,167,0.35))" />
          <text x="45" y="42" text-anchor="middle" fill="#FAFBFD" font-size="24">🏛️</text>
          <text x="45" y="66" text-anchor="middle" fill="#F8E6A0" font-size="8.5" font-weight="700" font-family="sans-serif">WINCHESTER</text>
          <text x="45" y="77" text-anchor="middle" fill="#86C5FF" font-size="8.5" font-weight="700" font-family="sans-serif">SOCIAL</text>
        </g>
      </svg>

      <!-- Overlay Tag -->
      <div style="position: absolute; bottom: 12px; left: 12px; right: 12px; background: rgba(250, 251, 253, 0.95); backdrop-filter: blur(8px); padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border); box-shadow: var(--shadow-card); max-width: 320px;">
        <div style="font-weight: 700; font-size: 0.9rem; color: var(--color-forest-dark);">Proposed Winchester Social</div>
        <div style="font-size: 0.8rem; color: var(--color-charcoal-muted); margin-top: 0.15rem;">Former Old St Clement's Surgery • Upper Brook St / Tanner St</div>
        <div style="font-size: 0.76rem; color: var(--color-terracotta-dark); font-weight: 700; margin-top: 0.3rem;">Opposite Bus Station • 10 mins walk from Rail Station</div>
      </div>
    </div>
  `;
}
