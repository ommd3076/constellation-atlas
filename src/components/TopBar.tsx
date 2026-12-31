import { Bookmark, BookOpen, Compass, Layers, RotateCcw } from "lucide-react";

export type DrawerTab = "atlas" | "lessons" | "layers" | "bookmarks" | null;

interface TopBarProps {
  activeDrawer: DrawerTab;
  bookmarkCount: number;
  onToggleDrawer: (tab: Exclude<DrawerTab, null>) => void;
  onResetView: () => void;
}

export function TopBar({
  activeDrawer,
  bookmarkCount,
  onToggleDrawer,
  onResetView,
}: TopBarProps) {
  return (
    <header className="chrome-top">
      <div className="brand-plate">
        <h1>Constellation Atlas</h1>
        <span className="brand-meta">IAU 88 · Three.js WebGL · Anime.js</span>
      </div>

      <nav className="toolbar" aria-label="Observatory panels">
        <button
          type="button"
          className="obs-btn"
          aria-pressed={activeDrawer === "atlas"}
          onClick={() => onToggleDrawer("atlas")}
        >
          <Compass size={15} aria-hidden="true" />
          Atlas (88)
        </button>
        <button
          type="button"
          className="obs-btn"
          aria-pressed={activeDrawer === "lessons"}
          onClick={() => onToggleDrawer("lessons")}
        >
          <BookOpen size={15} aria-hidden="true" />
          Lessons
        </button>
        <button
          type="button"
          className="obs-btn"
          aria-pressed={activeDrawer === "layers"}
          onClick={() => onToggleDrawer("layers")}
        >
          <Layers size={15} aria-hidden="true" />
          Layers
        </button>
        <button
          type="button"
          className="obs-btn"
          aria-pressed={activeDrawer === "bookmarks"}
          onClick={() => onToggleDrawer("bookmarks")}
        >
          <Bookmark size={15} aria-hidden="true" />
          Saved{bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}
        </button>
        <button
          type="button"
          className="obs-btn"
          aria-label="Reset camera to northern horizon"
          onClick={onResetView}
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
