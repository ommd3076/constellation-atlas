import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { animateDrawerReveal } from "../motion/panelMotion";
import type { SkyLayerState } from "../types/astro";

interface LayersDrawerProps {
  layers: SkyLayerState;
  onChange: (next: SkyLayerState) => void;
  onClose: () => void;
}

const LAYER_OPTIONS: { key: keyof SkyLayerState; label: string }[] = [
  { key: "lines", label: "Constellation Lines" },
  { key: "labels", label: "Name Labels" },
  { key: "grid", label: "Alt/Az Grid" },
  { key: "ecliptic", label: "Ecliptic Ring" },
  { key: "horizon", label: "Horizon Mask" },
  { key: "milkyWay", label: "Milky Way Field" },
  { key: "reducedGraphics", label: "Reduced Graphics" },
];

export function LayersDrawer({ layers, onChange, onClose }: LayersDrawerProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    animateDrawerReveal(ref.current);
  }, []);

  return (
    <aside ref={ref} className="drawer left" aria-label="Sky layer toggles">
      <div className="drawer-header">
        <h2>Sky Layers</h2>
        <button type="button" className="icon-btn" aria-label="Close layers drawer" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="drawer-body">
        <div className="layer-grid">
          {LAYER_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className="obs-btn"
              aria-pressed={layers[opt.key]}
              onClick={() => onChange({ ...layers, [opt.key]: !layers[opt.key] })}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: "0.8rem", color: "var(--ink-muted)", lineHeight: 1.5 }}>
          Reduced Graphics caps WebGL pixel ratio at 1× and pauses atmospheric star scintillation
          for lower-power mobile GPUs.
        </p>
      </div>
    </aside>
  );
}
