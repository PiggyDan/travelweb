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

export const ROUTE_ATTRIBUTION = "Routes: OSRM on OpenStreetMap data (estimates)";
