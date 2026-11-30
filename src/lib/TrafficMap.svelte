<script lang="ts">
	import { onMount } from 'svelte';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

	let mapElement: HTMLDivElement;
	let mapError = $state('');

	const portFeatures = {
		type: 'FeatureCollection' as const,
		features: [
			...[
				{ name: 'Göteborg', coordinates: [11.9746, 57.7089] },
				{ name: 'Malmö', coordinates: [13.0038, 55.605] },
				{ name: 'Stockholm', coordinates: [18.0686, 59.3293] },
				{ name: 'Oxelösund', coordinates: [17.102, 58.67] },
				{ name: 'Luleå', coordinates: [22.1547, 65.5848] }
			].map(({ name, coordinates }) => ({
				type: 'Feature' as const,
				properties: { kind: 'port', name },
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
					bounds: [
						[9.5, 54.5],
						[30.5, 67.5]
					],
					fitBoundsOptions: { padding: 28, maxZoom: 5.1 },
					attributionControl: true,
					interactive: true
				});

				map.addControl(new maplibre.NavigationControl({ showCompass: false }), 'top-right');
				map.on('load', () => {
					if (!map) return;
					map.addSource('port-data', { type: 'geojson', data: portFeatures });
					map.addLayer({
						id: 'port-markers',
						type: 'circle',
						source: 'port-data',
						filter: ['==', ['get', 'kind'], 'port'],
						paint: { 'circle-radius': 5, 'circle-color': '#17495d', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2 }
					});
					map.addLayer({
						id: 'port-labels',
						type: 'symbol',
						source: 'port-data',
						filter: ['==', ['get', 'kind'], 'port'],
						layout: { 'text-field': ['get', 'name'], 'text-size': 11, 'text-offset': [0.7, 0], 'text-anchor': 'left' },
						paint: { 'text-color': '#173d4e', 'text-halo-color': '#ffffff', 'text-halo-width': 1.5 }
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
	<div class="map-canvas" bind:this={mapElement} aria-label="Interactive map of Swedish port towns"></div>
	{#if mapError}<p class="map-error" role="status">{mapError}</p>{/if}
	<div class="map-legend" aria-label="Map legend"><span><i class="port-key"></i>Hamnorter</span></div>
</div>

<style>
	.map-shell { position: relative; height: 17rem; overflow: hidden; border: 1px solid #d8e5e8; border-radius: var(--sma-border-radius); background: #e8f1f3; }
	.map-canvas { width: 100%; height: 100%; }
	.map-legend { position: absolute; z-index: 2; right: .6rem; bottom: .6rem; display: flex; gap: .65rem; padding: .4rem .55rem; border: 1px solid #dbe4e7; border-radius: var(--sma-border-radius); background: #fffffff0; color: #526772; font-size: .68rem; pointer-events: none; }
	.map-legend span { display: flex; align-items: center; gap: .3rem; }
	.port-key { width: .5rem; height: .5rem; border: 1px solid white; border-radius: 50%; background: #17495d; box-shadow: 0 0 0 1px #17495d; }
	.map-error { position: absolute; inset: auto .6rem .6rem; margin: 0; padding: .4rem .5rem; border-radius: var(--sma-border-radius); background: #fff; color: #7c3d27; font-size: .72rem; }
	:global(.maplibregl-ctrl-group) { border-radius: var(--sma-border-radius); box-shadow: 0 1px 4px #18364322; }
	:global(.maplibregl-ctrl-attrib) { font-size: 9px; }
	@media (max-width: 620px) { .map-shell { height: 14rem; } }
</style>
