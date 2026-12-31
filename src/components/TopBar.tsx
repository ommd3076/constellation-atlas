import { Bookmark, BookOpen, Compass, Eye, Layers, RotateCcw, Search, Sparkles } from "lucide-react";

export type DrawerTab = "atlas" | "tonight" | "lessons" | "layers" | "bookmarks" | null;

interface TopBarProps {
  activeDrawer: DrawerTab;
  bookmarkCount: number;
  nightVision: boolean;
  onToggleDrawer: (tab: Exclude<DrawerTab, null>) => void;
  onOpenSearch: () => void;
  onToggleNightVision: () => void;
  onResetView: () => void;
}

export function TopBar({
  activeDrawer,
  bookmarkCount,
  nightVision,
  onToggleDrawer,
  onOpenSearch,
  onToggleNightVision,
  onResetView,
}: TopBarProps) {
  return (
    <header className="chrome-top">
      <div className="brand-plate">
        <h1>Constellation Atlas</h1>
        <span className="brand-meta">IAU 88 · 33 Plotted · Planets · Messier · WebGL</span>
      </div>

      <nav className="toolbar" aria-label="Observatory panels">
        <button type="button" className="obs-btn" onClick={onOpenSearch} aria-label="Open catalog search (/)">
          <Search size={15} aria-hidden="true" />
          Search
        </button>
        <button type="button" className="obs-btn" aria-pressed={activeDrawer === "atlas"} onClick={() => onToggleDrawer("atlas")}>
          <Compass size={15} aria-hidden="true" />
          Atlas (88)
        </button>
        <button type="button" className="obs-btn" aria-pressed={activeDrawer === "tonight"} onClick={() => onToggleDrawer("tonight")}>
          <Sparkles size={15} aria-hidden="true" />
          Tonight
        </button>
        <button type="button" className="obs-btn" aria-pressed={activeDrawer === "lessons"} onClick={() => onToggleDrawer("lessons")}>
          <BookOpen size={15} aria-hidden="true" />
          Lessons
        </button>
        <button type="button" className="obs-btn" aria-pressed={activeDrawer === "layers"} onClick={() => onToggleDrawer("layers")}>
          <Layers size={15} aria-hidden="true" />
          Layers
        </button>
        <button type="button" className="obs-btn" aria-pressed={activeDrawer === "bookmarks"} onClick={() => onToggleDrawer("bookmarks")}>
          <Bookmark size={15} aria-hidden="true" />
          Saved{bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}
        </button>
        <button
          type="button"
          className="obs-btn"
          aria-pressed={nightVision}
          aria-label="Toggle red night-vision mode"
          title="Night-vision dark adaptation filter"
          onClick={onToggleNightVision}
        >
          <Eye size={15} aria-hidden="true" />
        </button>
        <button type="button" className="obs-btn" aria-label="Reset camera to northern horizon" onClick={onResetView}>
          <RotateCcw size={15} aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
