import { useEffect, useMemo, useRef, useState } from "react";
import { DEEP_SKY_OBJECTS } from "../data/deepSky";
import { IAU_CONSTELLATIONS } from "../data/iau";
import { STAR_CATALOG } from "../data/stars";

export interface PaletteTarget {
  kind: "constellation" | "star" | "dso";
  id: string;
  label: string;
  meta: string;
}

interface CommandPaletteProps {
  open: boolean;
  onSelect: (target: PaletteTarget) => void;
  onClose: () => void;
}

export function CommandPalette({ open, onSelect, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const allItems = useMemo<PaletteTarget[]>(() => {
    return [
      ...IAU_CONSTELLATIONS.map((c) => ({
        kind: "constellation" as const,
        id: c.abbr,
        label: c.name,
        meta: `IAU ${c.abbr} · ${c.quadrant}`,
      })),
      ...STAR_CATALOG.map((s) => ({
        kind: "star" as const,
        id: s.id,
        label: s.name,
        meta: `Star · ${s.bayer ?? s.constellation} · V ${s.vmag.toFixed(1)}`,
      })),
      ...DEEP_SKY_OBJECTS.map((d) => ({
        kind: "dso" as const,
        id: d.id,
        label: `${d.catalog} ${d.name}`,
        meta: `${d.kind} · ${d.constellation}`,
      })),
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 14);
    return allItems
      .filter((item) => item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q))
      .slice(0, 20);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div
      className="palette-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="palette-card" role="dialog" aria-modal="true" aria-label="Search sky catalog">
        <input
          ref={inputRef}
          className="palette-input"
          placeholder="Search 88 constellations, 99+ stars, Messier galaxies & nebulae…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="palette-list">
          {results.map((item) => (
            <button
              key={`${item.kind}:${item.id}`}
              type="button"
              className="constellation-row"
              onClick={() => {
                onSelect(item);
                onClose();
              }}
            >
              <strong>{item.label}</strong>
              <span className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)" }}>
                {item.meta}
              </span>
            </button>
          ))}
          {results.length === 0 && <p className="empty-note">No sky objects matched "{query}".</p>}
        </div>
      </div>
    </div>
  );
}
