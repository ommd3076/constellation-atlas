import { useMemo } from "react";
import { Download, X } from "lucide-react";
import { buildTonightReport } from "../astro/events";
import { buildObservingPlanMarkdown, triggerTextDownload } from "../utils/exportPlan";
import type { CityPreset, SavedBookmark } from "../types/astro";

interface TonightDrawerProps {
  city: CityPreset;
  date: Date;
  bookmarks: SavedBookmark[];
  onFocusConstellation: (abbr: string) => void;
  onClose: () => void;
}

export function TonightDrawer({
  city,
  date,
  bookmarks,
  onFocusConstellation,
  onClose,
}: TonightDrawerProps) {
  const report = useMemo(() => buildTonightReport(date, city), [date, city]);

  return (
    <aside className="drawer left" aria-label="Tonight's sky highlights">
      <div className="drawer-header">
        <h2>Tonight's Sky</h2>
        <button type="button" className="icon-btn" aria-label="Close tonight drawer" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="drawer-body">
        <div className="stat-box">
          <span>Moon Phase</span>
          <strong>{report.moonPhase} · {report.moonIllumPct}% lit</strong>
          <p style={{ fontSize: "0.76rem", color: "var(--ink-secondary)", marginTop: 4 }}>
            {report.darkSkyNote}
          </p>
        </div>

        {report.showers.length > 0 && (
          <div className="lesson-card active">
            <span className="mono" style={{ fontSize: "0.7rem", color: "var(--brass)" }}>
              ACTIVE METEOR SHOWER
            </span>
            {report.showers.map((sh) => (
              <div key={sh.id} style={{ fontSize: "0.82rem" }}>
                <strong>{sh.name}</strong> · ZHR ~{sh.zhr}/hr ({sh.parentBody})
              </div>
            ))}
          </div>
        )}

        <div>
          <h3 style={{ fontSize: "1rem", marginBottom: 6 }}>Best Targets Above Horizon</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {report.highlights.map((h) => (
              <button
                key={`${h.kind}:${h.id}`}
                type="button"
                className="constellation-row"
                onClick={() => {
                  if (h.kind === "constellation") onFocusConstellation(h.id);
                }}
              >
                <div>
                  <strong>{h.label}</strong>
                  <div style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>{h.detail}</div>
                </div>
                <span className="badge visible">{h.altDeg.toFixed(0)}°</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="obs-btn"
          style={{ width: "fit-content" }}
          onClick={() => {
            const md = buildObservingPlanMarkdown(city, date, bookmarks);
            triggerTextDownload("observing-plan.md", md);
          }}
        >
          <Download size={14} aria-hidden="true" /> Export Observing Plan (.md)
        </button>
      </div>
    </aside>
  );
}
