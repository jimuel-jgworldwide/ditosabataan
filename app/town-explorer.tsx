"use client";

import Link from "next/link";
import { useState } from "react";
import { bataanPaths, mapOutlinePath, mapViewBox } from "./bataan-map-data";
import { MediaPlaceholder } from "./components";
import { towns } from "./data";

export default function TownExplorer() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activeTown = towns.find((town) => town.slug === activeSlug);

  return <div className="town-section-grid">
    <div className="town-grid" aria-label="Bataan towns and city">
      {towns.map((town) => <Link
        key={town.slug}
        href={`/explore/${town.slug}`}
        className={`town-tile district-${town.district}${activeSlug === town.slug ? " town-tile-active" : ""}`}
        onMouseEnter={() => setActiveSlug(town.slug)}
        onMouseLeave={() => setActiveSlug(null)}
        onFocus={() => setActiveSlug(town.slug)}
        onBlur={() => setActiveSlug(null)}
        aria-label={`Explore ${town.name}`}
      >
        <MediaPlaceholder label={town.name} tone={town.district === 1 ? "orange" : town.district === 2 ? "red" : "teal"} />
        <span>{town.name}</span>
      </Link>)}
    </div>
    <div className="bataan-map-panel">
      <svg className="bataan-map-svg" viewBox={mapViewBox} aria-label={`Interactive map of Bataan. ${activeTown ? `${activeTown.name} highlighted.` : "No place highlighted."}`}>
        <defs><clipPath id="bataan-map-clip"><path d={mapOutlinePath} /></clipPath></defs>
        <g className="map-extrusion" aria-hidden="true">
          <path d={mapOutlinePath} transform="translate(0 17)" />
        </g>
        <g className="map-extrusion map-extrusion-mid" aria-hidden="true">
          <path d={mapOutlinePath} transform="translate(0 9)" />
        </g>
        <path className="map-top-base" d={mapOutlinePath} aria-hidden="true" />
        <g className="map-top" clipPath="url(#bataan-map-clip)">
          {bataanPaths.map((area) => {
            const town = towns.find((item) => item.slug === area.slug);
            if (!town) return null;
            return <a
              key={area.slug}
              href={`/explore/${town.slug}`}
              aria-label={`Explore ${town.name}`}
              onMouseEnter={() => setActiveSlug(town.slug)}
              onMouseLeave={() => setActiveSlug(null)}
              onFocus={() => setActiveSlug(town.slug)}
              onBlur={() => setActiveSlug(null)}
              className={`map-area district-${town.district}${activeSlug === town.slug ? " map-area-active" : ""}`}
            ><path d={area.d} /></a>;
          })}
        </g>
        <image className="map-boundaries" href="/bataan-internal-lines.png" width="379" height="407" aria-hidden="true" />
        <path className="map-perimeter" d={mapOutlinePath} aria-hidden="true" />
      </svg>
      <div className="map-selection" aria-live="polite"><span>{activeTown ? "Highlighted place" : "Explore the map"}</span><strong>{activeTown?.name ?? "Hover over a place"}</strong>{activeTown && <Link href={`/explore/${activeTown.slug}`}>Explore town <span aria-hidden="true">↗</span></Link>}</div>
      <div className="map-key"><span>◆ District 1</span><span>◆ District 2</span><span>◆ District 3</span></div>
      <small className="map-credit">Illustrative contours traced from the supplied wireframe · For exploration only</small>
    </div>
  </div>;
}
