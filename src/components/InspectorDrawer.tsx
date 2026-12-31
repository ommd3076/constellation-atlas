import { useEffect, useRef } from "react";
import { Bookmark, Crosshair, X } from "lucide-react";
import { equatorialToHorizontal, makeObserver } from "../astro/coordinates";
import { formatAzimuthCompass, formatDec, formatRa } from "../astro/format";
import { spectralColor } from "../astro/spectral";
import { FIGURE_BY_ABBR } from "../data/figures";
import { IAU_BY_ABBR } from "../data/iau";
import { STAR_BY_ID, starsInConstellation } from "../data/stars";
import { animateDrawerReveal } from "../motion/panelMotion";
import { AltitudeCurve } from "./AltitudeCurve";
import type { CityPreset, SavedBookmark, SelectedSkyObject } from "../types/astro";

interface InspectorDrawerProps {
  selected: SelectedSkyObject;
  city: CityPreset;
  date: Date;
  bookmarks: SavedBookmark[];
  onToggleBookmark: (entry: Omit<SavedBookmark, "savedAt">) => void;
  onSelectStar: (starId: string) => void;
  onFocusConstellation: (abbr: string) => void;
  onClose: () => void;
}

export function InspectorDrawer({
  selected,
  city,
  date,
  bookmarks,
  onToggleBookmark,
  onSelectStar,
  onFocusConstellation,
  onClose,
}: InspectorDrawerProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    animateDrawerReveal(ref.current);
  }, [selected.id, selected.kind]);

  const observer = makeObserver(city);

  if (selected.kind === "star") {
    const star = STAR_BY_ID.get(selected.id);
    if (!star) return null;
    const hor = equatorialToHorizontal(star.raHours, star.decDeg, date, observer);
    const parent = IAU_BY_ABBR.get(star.constellation);
    const saved = bookmarks.some((b) => b.kind === "star" && b.id === star.id);

    return (
      <aside ref={ref} className="drawer right" aria-label={`Star inspector for ${star.name}`}>
        <div className="drawer-header">
          <div>
            <h2>{star.name}</h2>
            <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
              {star.bayer ?? star.id} · {parent?.name ?? star.constellation}
            </span>
          </div>
          <button type="button" className="icon-btn" aria-label="Close inspector" onClick={onClose}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="obs-btn"
              aria-pressed={saved}
              onClick={() => onToggleBookmark({ kind: "star", id: star.id, label: star.name })}
            >
              <Bookmark size={14} aria-hidden="true" /> {saved ? "Saved" : "Save"}
            </button>
            {FIGURE_BY_ABBR.has(star.constellation) && (
              <button
                type="button"
                className="obs-btn"
                onClick={() => onFocusConstellation(star.constellation)}
              >
                <Crosshair size={14} aria-hidden="true" /> View {parent?.name}
              </button>
            )}
          </div>

          <div className="stat-grid">
            <div className="stat-box"><span>Right Ascension</span><strong>{formatRa(star.raHours)}</strong></div>
            <div className="stat-box"><span>Declination</span><strong>{formatDec(star.decDeg)}</strong></div>
            <div className="stat-box"><span>Altitude</span><strong>{hor.altDeg.toFixed(1)}°</strong></div>
            <div className="stat-box"><span>Azimuth</span><strong>{formatAzimuthCompass(hor.azDeg)}</strong></div>
            <div className="stat-box"><span>Magnitude (V)</span><strong>{star.vmag.toFixed(2)}</strong></div>
            <div className="stat-box"><span>Distance</span><strong>{star.distanceLy.toLocaleString()} ly</strong></div>
          </div>

          <div className="stat-box" style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: spectralColor(star.spectral),
                display: "inline-block",
              }}
              aria-hidden="true"
            />
            <span style={{ fontSize: "0.82rem", color: "var(--ink-secondary)", textTransform: "none" }}>
              Spectral class <strong className="mono">{star.spectral}</strong>
            </span>
          </div>

          <AltitudeCurve raHours={star.raHours} decDeg={star.decDeg} date={date} city={city} />

          {star.note && (
            <p style={{ fontSize: "0.88rem", color: "var(--ink-secondary)", lineHeight: 1.55 }}>
              {star.note}
            </p>
          )}
        </div>
      </aside>
    );
  }

  const iau = IAU_BY_ABBR.get(selected.id);
  if (!iau) return null;
  const fig = FIGURE_BY_ABBR.get(iau.abbr);
  const stars = starsInConstellation(iau.abbr);
  const saved = bookmarks.some((b) => b.kind === "constellation" && b.id === iau.abbr);
  const hor = fig
    ? equatorialToHorizontal(fig.centerRaHours, fig.centerDecDeg, date, observer)
    : null;

  return (
    <aside ref={ref} className="drawer right" aria-label={`Constellation dossier for ${iau.name}`}>
      <div className="drawer-header">
        <div>
          <h2>{iau.name}</h2>
          <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
            {iau.genitive} · IAU {iau.abbr}
          </span>
        </div>
        <button type="button" className="icon-btn" aria-label="Close inspector" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="drawer-body">
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="obs-btn"
            aria-pressed={saved}
            onClick={() =>
              onToggleBookmark({ kind: "constellation", id: iau.abbr, label: iau.name })
            }
          >
            <Bookmark size={14} aria-hidden="true" /> {saved ? "Saved" : "Save"}
          </button>
          {fig && (
            <button
              type="button"
              className="obs-btn"
              onClick={() => onFocusConstellation(iau.abbr)}
            >
              <Crosshair size={14} aria-hidden="true" /> Center in Sky
            </button>
          )}
        </div>

        <div className="stat-grid">
          <div className="stat-box"><span>Quadrant</span><strong>{iau.quadrant}</strong></div>
          <div className="stat-box"><span>Sky Area</span><strong>{iau.area_sq_deg} sq°</strong></div>
          {hor && (
            <>
              <div className="stat-box"><span>Altitude</span><strong>{hor.altDeg.toFixed(1)}°</strong></div>
              <div className="stat-box"><span>Azimuth</span><strong>{formatAzimuthCompass(hor.azDeg)}</strong></div>
            </>
          )}
        </div>

        {fig ? (
          <>
            <AltitudeCurve raHours={fig.centerRaHours} decDeg={fig.centerDecDeg} date={date} city={city} />
            <p style={{ fontSize: "0.88rem", color: "var(--ink-secondary)", lineHeight: 1.55 }}>
              {fig.summary}
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)", lineHeight: 1.5 }}>
              {fig.mythology}
            </p>
            <div>
              <h3 style={{ fontSize: "1rem", marginBottom: 8 }}>Notable Stars</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {stars.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="constellation-row"
                    onClick={() => onSelectStar(s.id)}
                  >
                    <div>
                      <strong>{s.name}</strong>{" "}
                      <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
                        {s.bayer}
                      </span>
                    </div>
                    <span className="mono tabular" style={{ fontSize: "0.76rem", color: "var(--ink-secondary)" }}>
                      V {s.vmag.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <p className="empty-note">
            Official IAU catalog entry recorded. 3D stick-figure geometry is not yet bundled for this constellation.
          </p>
        )}
      </div>
    </aside>
  );
}
