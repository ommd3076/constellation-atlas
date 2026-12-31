import { useEffect, useRef } from "react";
import { Trash2, X } from "lucide-react";
import { animateDrawerReveal } from "../motion/panelMotion";
import type { SavedBookmark } from "../types/astro";

interface BookmarksDrawerProps {
  bookmarks: SavedBookmark[];
  onOpen: (item: SavedBookmark) => void;
  onRemove: (item: SavedBookmark) => void;
  onClose: () => void;
}

export function BookmarksDrawer({
  bookmarks,
  onOpen,
  onRemove,
  onClose,
}: BookmarksDrawerProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    animateDrawerReveal(ref.current);
  }, []);

  return (
    <aside ref={ref} className="drawer left" aria-label="Saved observing bookmarks">
      <div className="drawer-header">
        <h2>Observing Log</h2>
        <button type="button" className="icon-btn" aria-label="Close observing log" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="drawer-body">
        {bookmarks.length === 0 ? (
          <p className="empty-note">
            No saved stars or constellations yet. Tap any bright star or open the Atlas to bookmark targets locally.
          </p>
        ) : (
          bookmarks.map((item) => (
            <div key={`${item.kind}:${item.id}`} className="constellation-row" style={{ cursor: "default" }}>
              <button
                type="button"
                style={{ background: "transparent", border: 0, textAlign: "left", padding: 0, cursor: "pointer", flex: 1 }}
                onClick={() => onOpen(item)}
              >
                <div style={{ fontWeight: 600 }}>{item.label}</div>
                <div className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)", textTransform: "uppercase" }}>
                  {item.kind}
                </div>
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={`Remove ${item.label}`}
                onClick={() => onRemove(item)}
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
