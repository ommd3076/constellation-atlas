import type { ScreenLabel } from "../scene/SkyEngine";

interface LabelOverlayProps {
  labels: ScreenLabel[];
}

export function LabelOverlay({ labels }: LabelOverlayProps) {
  return (
    <div className="label-layer" aria-hidden="true">
      {labels.map((label) => (
        <span
          key={label.id}
          className={`sky-label ${label.kind === "cardinal" ? "cardinal" : ""} ${
            label.active ? "active" : ""
          }`}
          style={{
            left: `${label.x.toFixed(1)}px`,
            top: `${label.y.toFixed(1)}px`,
          }}
        >
          {label.text}
        </span>
      ))}
    </div>
  );
}
