"use client";

import type { FeatureCollection } from "geojson";
import type { GeoJSONSource, Map as MapLibreMap, MapLayerMouseEvent } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { MONGOLIA_BORDER, MONGOLIA_STRIPES } from "@/data/mongolia-border";
import { MONGOLIA_OUTLINE } from "@/data/mongolia-outline";
import { MAP_STYLE_URL, MONGOLIA_BOUNDS, ROUTE_ATTRIBUTION, TERRAIN } from "@/lib/map-config";
import { cn } from "@/lib/utils";
import type { JourneyPlace, PlanLeg, Stop } from "@/types/journey";

/**
 * The Journey Builder map. MapLibre GL with 3D terrain when WebGL is available; otherwise (or if the
 * basemap fails to load) a simplified SVG map that still lets you pick places. Route lines say what
 * they are: dashed = calculated estimate, solid = verified by our drivers, dotted grey = no known road
 * route (drawn as a straight connector, never presented as a road).
 */

/** The page colour (sand-100): fills everything outside Mongolia. */
const MASK = "#f3eadb";
/** The Mongolian flag: red, blue, red. */
const FLAG = { red: "#c4272f", blue: "#015197" };

const C = { copper: "#b7793f", copperDeep: "#8c582a", sky: "#2e4b6d", grey: "#6b6962", red: "#b42318", amber: "#c2410c" };

interface Props {
  places: JourneyPlace[];
  stops: Stop[];
  legs: PlanLeg[];
  selected: string | null;
  onSelect: (slug: string) => void;
  className?: string;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function placesFC(places: JourneyPlace[], stops: Stop[], selected: string | null): FeatureCollection {
  const inJourney = new Set(stops.map((s) => s.slug));
  return {
    type: "FeatureCollection",
    features: places.map((p) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [p.lon, p.lat] },
      properties: { slug: p.slug, name: p.name, inJourney: inJourney.has(p.slug), selected: p.slug === selected },
    })),
  };
}

function stopsFC(places: JourneyPlace[], stops: Stop[]): FeatureCollection {
  const bySlug = new Map(places.map((p) => [p.slug, p]));
  const numbers = new Map<string, number[]>();
  stops.forEach((s, i) => numbers.set(s.slug, [...(numbers.get(s.slug) ?? []), i + 1]));
  return {
    type: "FeatureCollection",
    features: [...numbers.entries()].flatMap(([slug, n]) => {
      const p = bySlug.get(slug);
      return p
        ? [{ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: [p.lon, p.lat] }, properties: { slug, label: n.join("·") } }]
        : [];
    }),
  };
}

function routesFC(places: JourneyPlace[], legs: PlanLeg[]): FeatureCollection {
  const bySlug = new Map(places.map((p) => [p.slug, p]));
  return {
    type: "FeatureCollection",
    features: legs.flatMap((leg) => {
      const a = bySlug.get(leg.fromSlug);
      const b = bySlug.get(leg.toSlug);
      if (!a || !b) return [];
      let coords = leg.geometry;
      if (coords && coords.length > 1) {
        // Stored once per pair; orient it from this leg's start.
        const [x0, y0] = coords[0];
        if (Math.hypot(x0 - a.lon, y0 - a.lat) > Math.hypot(x0 - b.lon, y0 - b.lat)) coords = [...coords].reverse();
      } else {
        coords = null;
      }
      return [
        {
          type: "Feature" as const,
          geometry: { type: "LineString" as const, coordinates: coords ?? [[a.lon, a.lat], [b.lon, b.lat]] },
          properties: { basis: coords ? leg.basis : "unknown", difficulty: leg.difficulty },
        },
      ];
    }),
  };
}

export function JourneyMap({ places, stops, legs, selected, onSelect, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [mode, setMode] = useState<"loading" | "map" | "fallback">("loading");
  const [view, setView] = useState<"3d" | "2d">("3d");
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  });

  const pFC = useMemo(() => placesFC(places, stops, selected), [places, stops, selected]);
  const sFC = useMemo(() => stopsFC(places, stops), [places, stops]);
  const rFC = useMemo(() => routesFC(places, legs), [places, legs]);
  const data = useRef({ pFC, sFC, rFC });
  useEffect(() => {
    data.current = { pFC, sFC, rFC };
  });

  // Create the map once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!hasWebGL()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- WebGL can only be detected in the browser
      setMode("fallback");
      return;
    }
    let cancelled = false;
    let map: MapLibreMap | null = null;
    (async () => {
      try {
        const maplibre = await import("maplibre-gl");
        if (cancelled) return;
        maplibre.setWorkerUrl(`/vendor/maplibre-gl-worker-${maplibre.getVersion()}.mjs`);
        const mobile = window.matchMedia("(max-width: 1023px)").matches;
        map = new maplibre.Map({
          container,
          style: MAP_STYLE_URL,
          bounds: MONGOLIA_BOUNDS,
          fitBoundsOptions: { padding: mobile ? 12 : 40 },
          maxBounds: [
            [80, 37],
            [127, 56],
          ],
          maxPitch: 70,
          attributionControl: false,
        });
        map.addControl(new maplibre.AttributionControl({ compact: true, customAttribution: ROUTE_ATTRIBUTION }), "bottom-right");
        map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "top-right");
        mapRef.current = map;
        map.getCanvas().setAttribute("aria-label", "Map of Mongolia with the places you can add to your journey");

        map.on("load", () => {
          if (!map || cancelled) return;
          installLayers(map, data.current);
          setMode("map");
        });
        map.on("error", (event) => {
          if (map && !map.isStyleLoaded() && !("sourceId" in event)) setMode("fallback");
        });
        const pick = (e: MapLayerMouseEvent) => {
          const slug = e.features?.[0]?.properties?.slug as string | undefined;
          if (slug) onSelectRef.current(slug);
        };
        for (const layer of ["jb-places", "jb-stops"]) {
          map.on("click", layer, pick);
          map.on("mouseenter", layer, () => map && (map.getCanvas().style.cursor = "pointer"));
          map.on("mouseleave", layer, () => map && (map.getCanvas().style.cursor = ""));
        }
      } catch {
        if (!cancelled) setMode("fallback");
      }
    })();
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  // Push data changes into the sources.
  useEffect(() => {
    const map = mapRef.current;
    if (mode !== "map" || !map) return;
    (map.getSource("jb-place-points") as GeoJSONSource | undefined)?.setData(pFC);
    (map.getSource("jb-stop-points") as GeoJSONSource | undefined)?.setData(sFC);
    (map.getSource("jb-routes") as GeoJSONSource | undefined)?.setData(rFC);
  }, [mode, pFC, sFC, rFC]);

  // Frame the journey (or all of Mongolia) whenever the set of stops changes.
  const stopKey = stops.map((s) => s.slug).join(",");
  useEffect(() => {
    const map = mapRef.current;
    if (mode !== "map" || !map) return;
    const pts = sFC.features.map((f) => (f.geometry as GeoJSON.Point).coordinates as [number, number]);
    const pad = window.matchMedia("(max-width: 1023px)").matches ? 40 : 80;
    if (pts.length >= 2) {
      const lons = pts.map((p) => p[0]);
      const lats = pts.map((p) => p[1]);
      map.fitBounds([[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]], { padding: pad, maxZoom: 7.5, duration: 800, pitch: map.getPitch() });
    } else {
      map.fitBounds(MONGOLIA_BOUNDS, { padding: pad / 4, duration: 0, pitch: map.getPitch() });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reframe only when the places in the journey change
  }, [mode, stopKey]);

  // Fly to a selected place.
  useEffect(() => {
    const map = mapRef.current;
    const p = places.find((x) => x.slug === selected);
    if (mode !== "map" || !map || !p) return;
    map.easeTo({ center: [p.lon, p.lat], zoom: Math.max(map.getZoom(), 6), duration: 900 });
  }, [mode, selected, places]);

  function toggleView() {
    const map = mapRef.current;
    if (!map) return;
    const next = view === "3d" ? "2d" : "3d";
    if (next === "2d") {
      if (TERRAIN) map.setTerrain(null);
      map.easeTo({ pitch: 0, bearing: 0, duration: 600 });
    } else {
      if (TERRAIN) map.setTerrain({ source: "jb-dem", exaggeration: 1.4 });
      map.easeTo({ pitch: 45, duration: 600 });
    }
    setView(next);
  }

  return (
    <div className={cn("overflow-hidden bg-sand-100", className ?? "relative")}>
      <div ref={containerRef} className={cn("absolute inset-0 h-full w-full", mode === "fallback" && "hidden")} />
      {mode === "fallback" && <FallbackMap places={places} stops={stops} selected={selected} onSelect={onSelect} />}
      {mode === "loading" && (
        <p className="absolute inset-0 grid place-items-center text-sm text-charcoal-600" role="status">
          Loading map…
        </p>
      )}
      {mode === "map" && TERRAIN && (
        <button
          type="button"
          onClick={toggleView}
          aria-pressed={view === "3d"}
          className="absolute left-3 top-3 min-h-11 rounded-full bg-white/95 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-sky-950 shadow-md hover:bg-white"
        >
          {view === "3d" ? "Switch to 2D" : "Switch to 3D"}
        </button>
      )}
      {mode === "map" && <Legend />}
    </div>
  );
}

function Legend() {
  return (
    <div className="pointer-events-none absolute left-3 top-16 rounded-xl lg:bottom-8 lg:top-auto bg-white/95 px-3 py-2 text-[0.6875rem] leading-5 text-charcoal-700 shadow-md">
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.copper} strokeWidth="3" strokeDasharray="6 4" /></svg>
        Calculated estimate
      </p>
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.copper} strokeWidth="3" /></svg>
        Verified by our drivers
      </p>
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.red} strokeWidth="3" /></svg>
        Marked difficult / hazardous
      </p>
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.grey} strokeWidth="2" strokeDasharray="1 4" strokeLinecap="round" /></svg>
        No known road route
      </p>
    </div>
  );
}

/** Simplified map for browsers without WebGL (or when the basemap can't load). */
function FallbackMap({ places, stops, selected, onSelect }: Omit<Props, "legs" | "className">) {
  const { width, height, bounds, lonScale, path } = MONGOLIA_OUTLINE;
  const k = width / ((bounds.east - bounds.west) * lonScale);
  const xy = (p: { lat: number; lon: number }) => [(p.lon - bounds.west) * lonScale * k, (bounds.north - p.lat) * k] as const;
  const bySlug = new Map(places.map((p) => [p.slug, p]));
  const line = stops.map((s) => bySlug.get(s.slug)).filter((p): p is JourneyPlace => Boolean(p)).map((p) => xy(p).join(",")).join(" ");
  const inJourney = new Set(stops.map((s) => s.slug));
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
      <svg viewBox={`-20 -20 ${width + 40} ${height + 40}`} className="h-auto max-h-full w-full" role="img" aria-label="Simplified map of Mongolia">
        <defs>
          <linearGradient id="jb-flag-fill" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={FLAG.red} /><stop offset="0.3333" stopColor={FLAG.red} />
            <stop offset="0.3333" stopColor={FLAG.blue} /><stop offset="0.6667" stopColor={FLAG.blue} />
            <stop offset="0.6667" stopColor={FLAG.red} /><stop offset="1" stopColor={FLAG.red} />
          </linearGradient>
        </defs>
        <path d={path} fill="url(#jb-flag-fill)" fillOpacity="0.85" stroke="#8c582a" strokeWidth="2" />
        {line && <polyline points={line} fill="none" stroke={C.grey} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />}
        {places.map((p) => {
          const [x, y] = xy(p);
          return (
            <g key={p.slug}>
              <circle
                cx={x}
                cy={y}
                r={p.slug === selected ? 11 : 7}
                fill={inJourney.has(p.slug) ? C.copper : "#fff"}
                stroke={inJourney.has(p.slug) ? "#fff" : "#1a1a19"}
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => onSelect(p.slug)}
              >
                <title>{p.name}</title>
              </circle>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-center text-xs text-charcoal-600">
        Simplified map: your browser can&apos;t show the 3D map. Lines here are schematic, not roads.
      </p>
    </div>
  );
}

function installLayers(map: MapLibreMap, data: { pFC: FeatureCollection; sFC: FeatureCollection; rFC: FeatureCollection }) {
  if (TERRAIN) {
    map.addSource("jb-dem", { type: "raster-dem", ...TERRAIN });
    map.addSource("jb-dem-hs", { type: "raster-dem", ...TERRAIN });
    const firstSymbol = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
    map.addLayer(
      { id: "jb-hillshade", type: "hillshade", source: "jb-dem-hs", paint: { "hillshade-exaggeration": 0.6, "hillshade-shadow-color": "#3a3328" } },
      firstSymbol,
    );
    map.setTerrain({ source: "jb-dem", exaggeration: 1.4 });
    map.easeTo({ pitch: 45, duration: 0 });
  }
  // Show Mongolia only: everything outside the border is covered, and the basemap's country names hidden.
  for (const layer of map.getStyle().layers) {
    if (layer.type === "symbol" && /country/i.test(layer.id)) map.setLayoutProperty(layer.id, "visibility", "none");
  }
  map.addSource("jb-mongolia", { type: "geojson", data: {
    type: "Feature", properties: {},
    geometry: { type: "Polygon", coordinates: [[[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]], MONGOLIA_BORDER] },
  } });
  map.addLayer({ id: "jb-outside", type: "fill", source: "jb-mongolia", paint: { "fill-color": MASK, "fill-opacity": 1 } });
  // A thick, dark edge just below the border, so the country reads as a raised slab.
  map.addLayer({ id: "jb-slab", type: "line", source: "jb-mongolia", layout: { "line-join": "round" },
    paint: { "line-color": "#3d1214", "line-width": 7, "line-opacity": 0.55, "line-translate": [0, 6], "line-blur": 1 } });
  // The country in the flag's colours, translucent so the 3D terrain and hillshade show through.
  map.addSource("jb-flag", { type: "geojson", data: {
    type: "FeatureCollection",
    features: MONGOLIA_STRIPES.map((ring, i) => ({
      type: "Feature", properties: { color: i === 1 ? FLAG.blue : FLAG.red },
      geometry: { type: "Polygon", coordinates: [ring] },
    })),
  } });
  map.addLayer({ id: "jb-flag", type: "fill", source: "jb-flag",
    paint: { "fill-color": ["get", "color"] as unknown as string, "fill-opacity": 0.42, "fill-antialias": false } });
  map.addLayer({ id: "jb-border-glow", type: "line", source: "jb-mongolia",
    layout: { "line-join": "round" }, paint: { "line-color": "#1a1a19", "line-width": 9, "line-opacity": 0.18, "line-blur": 4 } });
  map.addLayer({ id: "jb-border", type: "line", source: "jb-mongolia",
    layout: { "line-join": "round" }, paint: { "line-color": "#f6e7c1", "line-width": 2.5 } });
  map.addSource("jb-routes", { type: "geojson", data: data.rFC });
  map.addSource("jb-place-points", { type: "geojson", data: data.pFC });
  map.addSource("jb-stop-points", { type: "geojson", data: data.sFC });
  const color = ["match", ["get", "difficulty"], "hazardous", C.red, "difficult", C.amber, C.copper] as unknown as string;
  map.addLayer({ id: "jb-route-casing", type: "line", source: "jb-routes", filter: ["!=", ["get", "basis"], "unknown"],
    layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#fff", "line-width": 6, "line-opacity": 0.8 } });
  map.addLayer({ id: "jb-route-verified", type: "line", source: "jb-routes", filter: ["==", ["get", "basis"], "verified"],
    layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": color, "line-width": 3.5 } });
  map.addLayer({ id: "jb-route-calculated", type: "line", source: "jb-routes", filter: ["==", ["get", "basis"], "calculated"],
    layout: { "line-join": "round" }, paint: { "line-color": color, "line-width": 3.5, "line-dasharray": [2, 1.5] } });
  map.addLayer({ id: "jb-route-unknown", type: "line", source: "jb-routes", filter: ["==", ["get", "basis"], "unknown"],
    layout: { "line-cap": "round" }, paint: { "line-color": C.grey, "line-width": 2, "line-dasharray": [0.2, 2.2] } });
  map.addLayer({ id: "jb-places", type: "circle", source: "jb-place-points", paint: {
    "circle-radius": ["case", ["get", "selected"], 9, ["get", "inJourney"], 6, 5],
    "circle-color": ["case", ["get", "inJourney"], C.copper, "#ffffff"],
    "circle-stroke-color": ["case", ["get", "inJourney"], "#ffffff", "#1a1a19"],
    "circle-stroke-width": ["case", ["get", "selected"], 3, 1.5],
  } });
  map.addLayer({ id: "jb-place-labels", type: "symbol", source: "jb-place-points", layout: {
    "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 12, "text-offset": [0, 1.1],
    "text-anchor": "top", "text-optional": true, "text-max-width": 9,
  }, paint: { "text-color": "#1a1a19", "text-halo-color": "#fff", "text-halo-width": 1.4 }, minzoom: 5 });
  map.addLayer({ id: "jb-stops", type: "circle", source: "jb-stop-points", paint: {
    "circle-radius": 11, "circle-color": C.copperDeep, "circle-stroke-color": "#fff", "circle-stroke-width": 2 } });
  map.addLayer({ id: "jb-stop-labels", type: "symbol", source: "jb-stop-points", layout: {
    "text-field": ["get", "label"], "text-font": ["Noto Sans Bold"], "text-size": 11, "text-allow-overlap": true,
  }, paint: { "text-color": "#fff" } });
}
