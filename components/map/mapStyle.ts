import type { StyleSpecification } from 'maplibre-gl';

export type Area = 'asakusa';

export const AREAS: Record<Area, { center: [number, number]; zoom: number; pitch: number; bearing: number; bounds: [[number, number], [number, number]] }> = {
  asakusa: { center: [139.7985, 35.7137], zoom: 15.9, pitch: 63, bearing: 100, bounds: [[139.775, 35.698], [139.827, 35.728]] },
};

export const ATTRIBUTION = '© OpenStreetMap contributors, Overture Maps Foundation';

export function palette(dark: boolean) {
  return dark
    ? { bg: '#14171d', park: '#1c2e22', cem: '#1f2a21', water: '#16395c', road: '#363b46', major: '#4b5160', foot: '#262a31', rail: '#5a5f6b', t: ['#3d424c', '#454b57', '#3a4150'], roof: '#2b2f37', tree: '#244a32', tb: '#c8402a', tr: '#2a2c31', gold: '#e8b84d', black: '#111', amber: '#e7a23a', hotel: '#3d8bff', sky: '#cdd9e8', air: ['#0b1020', '#2a2f45', '#14171d'] }
    : { bg: '#ece7df', park: '#bfe0a8', cem: '#d3e6c2', water: '#86c5ee', road: '#ffffff', major: '#fff4d9', foot: '#f6f2ea', rail: '#b9b2a6', t: ['#f4ede3', '#efedea', '#e6eaf0'], roof: '#d9d3ca', tree: '#5f9e57', tb: '#e0452b', tr: '#3d4049', gold: '#e6b043', black: '#1b1b1d', amber: '#f2a531', hotel: '#2f7cf6', sky: '#9fb6cf', air: ['#8fc3f2', '#f3ebe0', '#ece7df'] };
}

/** 3D area style: Overture buildings, landmarks in their real colors, trees, roads and water. */
export function mapStyle(area: Area, dark: boolean): StyleSpecification {
  const p = palette(dark);
  const d = (f: string) => `/map/${area}/${f}.json`;
  const lmc = ['match', ['get', 'k'], 'tb', p.tb, 'tr', p.tr, 'gold', p.gold, 'black', p.black, 'amber', p.amber, 'hotel', p.hotel, 'sky', p.sky, '#999'];
  const w = (a: number, b: number) => ['interpolate', ['linear'], ['zoom'], 14, a, 18, b];
  return {
    version: 8,
    sources: {
      lu: { type: 'geojson', data: d('lu') },
      wat: { type: 'geojson', data: d('wat') },
      seg: { type: 'geojson', data: d('seg') },
      bld: { type: 'geojson', data: d('bld') },
      lm: { type: 'geojson', data: d('lm') },
      tree: { type: 'geojson', data: d('tree') },
    },
    light: { anchor: 'map', color: '#fff4e6', intensity: 0.42, position: [1.5, 240, 38] },
    sky: { 'sky-color': p.air[0], 'horizon-color': p.air[1], 'fog-color': p.air[2], 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.7, 'fog-ground-blend': 0.35, 'atmosphere-blend': 0.6 },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': p.bg } },
      { id: 'park', type: 'fill', source: 'lu', filter: ['in', ['get', 'subtype'], ['literal', ['park', 'managed', 'horticulture', 'recreation']]], paint: { 'fill-color': p.park } },
      { id: 'cem', type: 'fill', source: 'lu', filter: ['==', ['get', 'subtype'], 'cemetery'], paint: { 'fill-color': p.cem } },
      { id: 'water', type: 'fill', source: 'wat', filter: ['==', ['geometry-type'], 'Polygon'], paint: { 'fill-color': p.water } },
      { id: 'foot', type: 'line', source: 'seg', filter: ['in', ['get', 'class'], ['literal', ['footway', 'path', 'steps', 'pedestrian']]], paint: { 'line-color': p.foot, 'line-width': w(0.5, 3) } },
      { id: 'road', type: 'line', source: 'seg', filter: ['in', ['get', 'class'], ['literal', ['residential', 'service', 'unclassified', 'living_street', 'tertiary']]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': p.road, 'line-width': w(1, 9) } },
      { id: 'major', type: 'line', source: 'seg', filter: ['in', ['get', 'class'], ['literal', ['secondary', 'primary', 'trunk', 'motorway']]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': p.major, 'line-width': w(2, 18) } },
      { id: 'rail', type: 'line', source: 'seg', filter: ['==', ['get', 'class'], 'standard_gauge'], paint: { 'line-color': p.rail, 'line-width': w(1.5, 6), 'line-dasharray': [3, 1.5] } },
      { id: 'bld', type: 'fill-extrusion', source: 'bld', paint: { 'fill-extrusion-color': ['match', ['get', 't'], 0, p.t[0], 1, p.t[1], p.t[2]], 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-opacity': 1, 'fill-extrusion-vertical-gradient': true } },
      { id: 'roof', type: 'fill-extrusion', source: 'bld', minzoom: 15, paint: { 'fill-extrusion-color': p.roof, 'fill-extrusion-base': ['get', 'h'], 'fill-extrusion-height': ['+', ['get', 'h'], 0.6], 'fill-extrusion-opacity': 1 } },
      { id: 'tree', type: 'fill-extrusion', source: 'tree', paint: { 'fill-extrusion-color': p.tree, 'fill-extrusion-base': ['*', ['get', 'h'], 0.3], 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-opacity': 1 } },
      { id: 'lm', type: 'fill-extrusion', source: 'lm', paint: { 'fill-extrusion-color': lmc, 'fill-extrusion-base': ['get', 'b'], 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-opacity': 1, 'fill-extrusion-vertical-gradient': true } },
    ],
  } as StyleSpecification;
}
