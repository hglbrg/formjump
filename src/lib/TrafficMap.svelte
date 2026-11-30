<script lang="ts">
	import { onMount } from 'svelte';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

	let mapElement: HTMLDivElement;
	let mapError = $state('');

	type Waypoint = { name: string; order: number; coordinates: [number, number] };
	const waypoints: Waypoint[] = [
		{ name: 'Vinga Syd · Pilot Boarding #1', order: 2, coordinates: [11.649163, 57.574793] },
		{ name: 'Sänkberget', order: 3, coordinates: [11.663855, 57.605217] },
		{ name: 'Uppgrund', order: 4, coordinates: [11.693432, 57.630648] },
		{ name: 'Böttö Västra', order: 5, coordinates: [11.705523, 57.648462] },
		{ name: 'Brandnäs', order: 6, coordinates: [11.737972, 57.654115] },
		{ name: 'Gäveskär', order: 7, coordinates: [11.771477, 57.659272] },
		{ name: 'Knippelholmen', order: 8, coordinates: [11.810448, 57.678718] },
		{ name: 'Älvsborg', order: 9, coordinates: [11.842125, 57.682318] },
		{ name: 'Tångudden', order: 10, coordinates: [11.864663, 57.685782] },
		{ name: 'Rya Nabbe', order: 11, coordinates: [11.881693, 57.687385] },
		{ name: 'Berth 551', order: 12, coordinates: [11.886535, 57.687937] },
		{ name: 'Nya Varvet', order: 13, coordinates: [11.893563, 57.689087] },
		{ name: 'Älvsborgsbron', order: 14, coordinates: [11.901867, 57.690705] },
		{ name: 'Eriksberg', order: 15, coordinates: [11.916820, 57.698437] },
		{ name: 'Fiskhamnskröken', order: 16, coordinates: [11.924132, 57.701178] },
		{ name: 'Lindholmen', order: 17, coordinates: [11.935715, 57.702050] },
		{ name: 'Floating Dock 190', order: 18, coordinates: [11.946152, 57.703035] },
		{ name: 'P-Arken', order: 19, coordinates: [11.953775, 57.705392] },
		{ name: 'Berth 195', order: 20, coordinates: [11.955595, 57.708067] },
		{ name: 'Frihamnen', order: 21, coordinates: [11.956185, 57.711677] }
	];

	const routeFeatures = {
		type: 'FeatureCollection' as const,
		features: [
			{
				type: 'Feature' as const,
				properties: { kind: 'route' },
				geometry: { type: 'LineString' as const, coordinates: waypoints.map((waypoint) => waypoint.coordinates) }
			},
			...waypoints.map(({ name, order, coordinates }) => ({
				type: 'Feature' as const,
				properties: { kind: 'waypoint', name, order },
				geometry: { type: 'Point' as const, coordinates }
			}))
		]
	};

	onMount(() => {
		let map: import('maplibre-gl').Map | undefined;
		let disposed = false;

		async function createMap() {
			try {
				const maplibre = await import('maplibre-gl');
				if (disposed) return;
				maplibre.setWorkerUrl(maplibreWorkerUrl);

				map = new maplibre.Map({
					container: mapElement,
					style: 'https://tiles.openfreemap.org/styles/bright',
					center: [11.8, 57.65],
					zoom: 9,
					attributionControl: true,
					interactive: true
				});

				map.addControl(new maplibre.NavigationControl({ showCompass: false }), 'top-right');
				map.on('load', () => {
					if (!map) return;
					map.addSource('route-data', { type: 'geojson', data: routeFeatures });
					map.addLayer({
						id: 'reference-route',
						type: 'line',
						source: 'route-data',
						filter: ['==', ['get', 'kind'], 'route'],
						layout: { 'line-join': 'round', 'line-cap': 'round' },
						paint: { 'line-color': '#28758a', 'line-width': 3.5, 'line-opacity': 0.95 }
					});
					map.addLayer({
						id: 'route-waypoints',
						type: 'circle',
						source: 'route-data',
						filter: ['==', ['get', 'kind'], 'waypoint'],
						paint: {
							'circle-radius': ['match', ['get', 'order'], 2, 6, 21, 6, 3.5],
							'circle-color': ['match', ['get', 'order'], 2, '#bf6a2a', 21, '#1f7550', '#28758a'],
							'circle-stroke-color': '#ffffff',
							'circle-stroke-width': 1.5
						}
					});
					map.addLayer({
						id: 'route-waypoint-labels',
						type: 'symbol',
						source: 'route-data',
						filter: ['==', ['get', 'kind'], 'waypoint'],
						layout: { 'text-field': ['to-string', ['get', 'order']], 'text-size': 9, 'text-offset': [0, 0], 'text-anchor': 'center' },
						paint: { 'text-color': '#ffffff', 'text-halo-color': '#17495d', 'text-halo-width': 1.5 }
					});
					map.on('click', 'route-waypoints', (event) => {
						const feature = event.features?.[0];
						if (!feature || !map) return;
						new maplibre.Popup({ closeButton: false, offset: 10 })
							.setLngLat(event.lngLat)
							.setText(`${feature.properties?.order}. ${feature.properties?.name}`)
							.addTo(map);
					});
					map.on('mouseenter', 'route-waypoints', () => {
						if (map) map.getCanvas().style.cursor = 'pointer';
					});
					map.on('mouseleave', 'route-waypoints', () => {
						if (map) map.getCanvas().style.cursor = '';
					});
					const routeBounds = new maplibre.LngLatBounds();
					waypoints.forEach(({ coordinates }) => routeBounds.extend(coordinates));
					map.fitBounds(routeBounds, {
						padding: { top: 32, right: 48, bottom: 36, left: 48 },
						maxZoom: 11,
						duration: 0
					});
				});
				map.on('error', () => {
					if (!map?.isStyleLoaded()) mapError = 'Kartunderlaget kunde inte läsas in. Kontrollera nätverksanslutningen.';
				});
			} catch {
				mapError = 'Kartan kunde inte startas i den här webbläsaren.';
			}
		}

		void createMap();
		return () => {
			disposed = true;
			map?.remove();
		};
	});
</script>

<div class="map-shell">
	<div class="map-canvas" bind:this={mapElement} aria-label="Interactive map of the Vinga Syd to Frihamnen reference route, with twenty waypoints"></div>
	{#if mapError}<p class="map-error" role="status">{mapError}</p>{/if}
	<div class="map-legend" aria-label="Map legend"><span><i class="route-key"></i>Referensrutt</span><span><i class="waypoint-key"></i>20 waypoints · välj punkt för namn</span></div>
</div>

<style>
	.map-shell { position: relative; height: 17rem; overflow: hidden; border: 1px solid #d8e5e8; border-radius: var(--sma-border-radius); background: #e8f1f3; }
	.map-canvas { width: 100%; height: 100%; }
	.map-legend { position: absolute; z-index: 2; right: .6rem; bottom: .6rem; display: flex; gap: .65rem; padding: .4rem .55rem; border: 1px solid #dbe4e7; border-radius: var(--sma-border-radius); background: #fffffff0; color: #526772; font-size: .68rem; pointer-events: none; }
	.map-legend span { display: flex; align-items: center; gap: .3rem; }
	.route-key { width: .9rem; border-top: 3px solid #28758a; }
	.waypoint-key { width: .5rem; height: .5rem; border: 1px solid white; border-radius: 50%; background: #28758a; box-shadow: 0 0 0 1px #28758a; }
	.map-error { position: absolute; inset: auto .6rem .6rem; margin: 0; padding: .4rem .5rem; border-radius: var(--sma-border-radius); background: #fff; color: #7c3d27; font-size: .72rem; }
	:global(.maplibregl-ctrl-group) { border-radius: var(--sma-border-radius); box-shadow: 0 1px 4px #18364322; }
	:global(.maplibregl-ctrl-attrib) { font-size: 9px; }
	@media (max-width: 620px) { .map-shell { height: 14rem; } }
</style>
