import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { equatorialToHorizontal, makeObserver } from "../astro/coordinates";
import { FIGURE_BY_ABBR } from "../data/figures";
import { IAU_CONSTELLATIONS } from "../data/iau";
import { animateDrawerReveal, animateStaggeredRows } from "../motion/panelMotion";
import type { CityPreset } from "../types/astro";

interface AtlasDrawerProps {
  city: CityPreset;
  date: Date;
  selectedAbbr: string | null;
  onSelectConstellation: (abbr: string) => void;
  onClose: () => void;
}

export function AtlasDrawer({
  city,
  date,
  selectedAbbr,
  onSelectConstellation,
  onClose,
}: AtlasDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [quadrant, setQuadrant] = useState("ALL");
  const [onlyPlotted, setOnlyPlotted] = useState(false);

  useEffect(() => {
    animateDrawerReveal(drawerRef.current);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IAU_CONSTELLATIONS.filter((c) => {
      if (quadrant !== "ALL" && c.quadrant !== quadrant) return false;
      if (onlyPlotted && !FIGURE_BY_ABBR.has(c.abbr)) return false;
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.abbr.toLowerCase().includes(q) &&
        !c.genitive.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      const aPlot = FIGURE_BY_ABBR.has(a.abbr) ? 0 : 1;
      const bPlot = FIGURE_BY_ABBR.has(b.abbr) ? 0 : 1;
      if (aPlot !== bPlot) return aPlot - bPlot;
      return a.name.localeCompare(b.name);
    });
  }, [query, quadrant, onlyPlotted]);

  useEffect(() => {
    animateStaggeredRows(listRef.current);
  }, [quadrant, onlyPlotted]);

  const observer = useMemo(() => makeObserver(city), [city]);

  return (
    <aside ref={drawerRef} className="drawer left" aria-label="All 88 IAU constellations">
      <div className="drawer-header">
        <h2>IAU Atlas ({filtered.length}/88)</h2>
        <button type="button" className="icon-btn" aria-label="Close atlas drawer" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="drawer-body">
        <label htmlFor="atlas-search" className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)" }}>
          Filter constellations
        </label>
        <input
          id="atlas-search"
          className="obs-input"
          placeholder="Search Orion, Crux, Cas..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <select
            aria-label="Filter by IAU quadrant"
            className="obs-select"
            value={quadrant}
            onChange={(e) => setQuadrant(e.target.value)}
          >
            <option value="ALL">All quadrants</option>
            <option value="NQ1">NQ1</option>
            <option value="NQ2">NQ2</option>
            <option value="NQ3">NQ3</option>
            <option value="NQ4">NQ4</option>
            <option value="SQ1">SQ1</option>
            <option value="SQ2">SQ2</option>
            <option value="SQ3">SQ3</option>
            <option value="SQ4">SQ4</option>
          </select>

          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.78rem", color: "var(--ink-secondary)" }}>
            <input
              type="checkbox"
              checked={onlyPlotted}
              onChange={(e) => setOnlyPlotted(e.target.checked)}
            />
            3D plotted only
          </label>
        </div>

        <div ref={listRef} style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {filtered.map((item) => {
            const fig = FIGURE_BY_ABBR.get(item.abbr);
            const aboveHorizon = fig
              ? equatorialToHorizontal(fig.centerRaHours, fig.centerDecDeg, date, observer).altDeg > 0
              : false;
            return (
              <button
                key={item.abbr}
                type="button"
                className="constellation-row"
                aria-current={selectedAbbr === item.abbr ? "true" : undefined}
                onClick={() => onSelectConstellation(item.abbr)}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                    {item.name}{" "}
                    <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
                      {item.abbr}
                    </span>
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                    {item.quadrant} · {item.area_sq_deg} sq°
                  </div>
                </div>
                <div style={{ display: "flex", gap: 5 }}>
                  {fig && (
                    <span className={`badge ${aboveHorizon ? "visible" : ""}`}>
                      {aboveHorizon ? "Up" : "Set"}
                    </span>
                  )}
                  {fig && <span className="badge brass">3D</span>}
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="empty-note">No constellations match those filters.</p>
          )}
        </div>
      </div>
    </aside>
  );
}
