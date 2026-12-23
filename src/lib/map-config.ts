/**
 * Map providers for the Journey Builder, in one place so they can be swapped without touching components.
 *
 * Basemap: OpenFreeMap (OpenStreetMap vector tiles, free, no key, no SLA). To change provider or self-host,
 * point NEXT_PUBLIC_MAP_STYLE_URL at any MapLibre style JSON: e.g. a self-hosted OpenMapTiles/PMTiles
 * style, or a commercial style URL with a domain-restricted key.
 *
 * Terrain: AWS Open Data "Terrain Tiles" (Terrarium-encoded elevation PNGs, free). To self-host, serve the
 * same {z}/{x}/{y}.png pyramid (or a Mapbox-RGB one, with NEXT_PUBLIC_TERRAIN_ENCODING=mapbox) and set
 * NEXT_PUBLIC_TERRAIN_TILES. Set NEXT_PUBLIC_TERRAIN_TILES=off to run without 3D terrain.
 */

export const MAP_STYLE_URL = process.env.NEXT_PUBLIC_MAP_STYLE_URL || "https://tiles.openfreemap.org/styles/liberty";

const terrainTiles = process.env.NEXT_PUBLIC_TERRAIN_TILES || "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";
export const TERRAIN =
  terrainTiles === "off"
    ? null
    : {
        tiles: [terrainTiles],
        encoding: (process.env.NEXT_PUBLIC_TERRAIN_ENCODING === "mapbox" ? "mapbox" : "terrarium") as "mapbox" | "terrarium",
        tileSize: 256,
        maxzoom: 14,
        attribution: process.env.NEXT_PUBLIC_TERRAIN_ATTRIBUTION || "Terrain: Mapzen / AWS Terrain Tiles",
      };

/** Mongolia, with a little margin. */
export const MONGOLIA_BOUNDS: [[number, number], [number, number]] = [
  [87.0, 41.2],
  [120.5, 52.4],
];

/**
 * Live traffic: Mapbox's traffic tiles, drawn over our own basemap. Needs a public (pk.) token, which every
 * visitor can see: restrict it to the site's domains in the Mapbox account. Without one, the map's traffic
 * button opens Google Maps instead. Mapbox requires its logo and the links below wherever this is shown.
 */
const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
/** How often Mapbox's speeds are worth fetching again. */
export const TRAFFIC_REFRESH_MS = 5 * 60_000;
export const TRAFFIC = mapboxToken
  ? {
      /** The tiles may be cached for 12 hours, so each refresh asks for them at a new address. */
      tiles: () => [`https://api.mapbox.com/v4/mapbox.mapbox-traffic-v1/{z}/{x}/{y}.vector.pbf?access_token=${mapboxToken}&fresh=${Math.floor(Date.now() / TRAFFIC_REFRESH_MS)}`],
      attribution:
        '<a href="https://www.mapbox.com/about/maps/" target="_blank" rel="noopener">© Mapbox</a> <a href="https://www.openstreetmap.org/about/" target="_blank" rel="noopener">© OpenStreetMap</a> <a href="https://www.mapbox.com/map-feedback/" target="_blank" rel="noopener">Improve this map</a>',
    }
  : null;

export const ROUTE_ATTRIBUTION = "Routes: OSRM on OpenStreetMap data (estimates)";
