import { useCallback, useEffect, useRef, useState } from "react";
import { CITY_PRESETS } from "./astro/cities";
import { AtlasDrawer } from "./components/AtlasDrawer";
import { BookmarksDrawer } from "./components/BookmarksDrawer";
import { BottomDock } from "./components/BottomDock";
import { CommandPalette, type PaletteTarget } from "./components/CommandPalette";
import { InspectorDrawer } from "./components/InspectorDrawer";
import { LabelOverlay } from "./components/LabelOverlay";
import { LayersDrawer } from "./components/LayersDrawer";
import { LessonsDrawer } from "./components/LessonsDrawer";
import { TonightDrawer } from "./components/TonightDrawer";
import { TopBar, type DrawerTab } from "./components/TopBar";
import { loadBookmarks, saveBookmarks, toggleBookmark } from "./data/bookmarks";
import { DSO_BY_ID } from "./data/deepSky";
import { FIGURE_BY_ABBR } from "./data/figures";
import { SkyEngine, type ScreenLabel, type SkyTelemetry } from "./scene/SkyEngine";
import type {
  CityPreset,
  GuidedLesson,
  SavedBookmark,
  SelectedSkyObject,
  SkyLayerState,
} from "./types/astro";

const DEFAULT_LAYERS: SkyLayerState = {
  lines: true,
  labels: true,
  grid: true,
  ecliptic: true,
  horizon: true,
  milkyWay: true,
  reducedGraphics: false,
};

export function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<SkyEngine | null>(null);

  const [city, setCity] = useState<CityPreset>(CITY_PRESETS[0]);
  const [date, setDate] = useState<Date>(() => new Date("2026-12-31T16:30:00Z"));
  const [playing, setPlaying] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(600);
  const [layers, setLayers] = useState<SkyLayerState>(DEFAULT_LAYERS);
  const [drawer, setDrawer] = useState<DrawerTab>("atlas");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [nightVision, setNightVision] = useState(false);
  const [selected, setSelected] = useState<SelectedSkyObject | null>({
    kind: "constellation",
    id: "Ori",
  });
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<SavedBookmark[]>(() => loadBookmarks());
  const [labels, setLabels] = useState<ScreenLabel[]>([]);
  const [telemetry, setTelemetry] = useState<SkyTelemetry | null>(null);

  useEffect(() => {
    document.body.classList.toggle("night-vision", nightVision);
  }, [nightVision]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "/" || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) && !paletteOpen) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new SkyEngine(canvas, city, date, layers, {
      onSelect: (obj) => {
        if (obj) setSelected(obj);
      },
      onLabels: setLabels,
      onTelemetry: setTelemetry,
    });
    engineRef.current = engine;
    engine.focusConstellation("Ori");
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.updateState(city, date, layers, selected);
  }, [city, date, layers, selected]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setDate((prev) => new Date(prev.getTime() + speedMultiplier * 100));
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, speedMultiplier]);

  const handleToggleDrawer = useCallback((tab: Exclude<DrawerTab, null>) => {
    setDrawer((prev) => (prev === tab ? null : tab));
  }, []);

  const handleSelectConstellation = useCallback((abbr: string) => {
    setSelected({ kind: "constellation", id: abbr });
    if (FIGURE_BY_ABBR.has(abbr)) {
      engineRef.current?.focusConstellation(abbr);
    }
  }, []);

  const handleSelectStar = useCallback((starId: string) => {
    setSelected({ kind: "star", id: starId });
    engineRef.current?.focusStar(starId);
  }, []);

  const handlePaletteSelect = useCallback(
    (target: PaletteTarget) => {
      if (target.kind === "constellation") handleSelectConstellation(target.id);
      else if (target.kind === "star") handleSelectStar(target.id);
      else {
        const dso = DSO_BY_ID.get(target.id);
        if (dso) handleSelectConstellation(dso.constellation);
      }
    },
    [handleSelectConstellation, handleSelectStar]
  );

  const handleStartLesson = useCallback((lesson: GuidedLesson) => {
    setActiveLessonId(lesson.id);
    const nextCity = CITY_PRESETS.find((c) => c.id === lesson.cityId) ?? CITY_PRESETS[0];
    setCity(nextCity);
    setDate(new Date(lesson.isoTime));
    setSelected({ kind: "constellation", id: lesson.focusAbbr });
    window.setTimeout(() => engineRef.current?.focusConstellation(lesson.focusAbbr), 80);
  }, []);

  const handleToggleBookmark = useCallback((entry: Omit<SavedBookmark, "savedAt">) => {
    setBookmarks((prev) => {
      const next = toggleBookmark(prev, entry);
      saveBookmarks(next);
      return next;
    });
  }, []);

  const handleGeolocation = useCallback(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setCity({
        id: "gps-local",
        name: `GPS (${pos.coords.latitude.toFixed(1)}°, ${pos.coords.longitude.toFixed(1)}°)`,
        country: "Local",
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
        elevationM: Math.max(0, pos.coords.altitude ?? 0),
      });
    });
  }, []);

  const selectedAbbr = selected?.kind === "constellation" ? selected.id : null;

  return (
    <>
      <canvas ref={canvasRef} className="sky-canvas" aria-label="Interactive 3D celestial sphere WebGL viewport" />
      <LabelOverlay labels={labels} />

      <TopBar
        activeDrawer={drawer}
        bookmarkCount={bookmarks.length}
        nightVision={nightVision}
        onToggleDrawer={handleToggleDrawer}
        onOpenSearch={() => setPaletteOpen(true)}
        onToggleNightVision={() => setNightVision((v) => !v)}
        onResetView={() => engineRef.current?.resetHorizonView()}
      />

      {drawer === "atlas" && (
        <AtlasDrawer
          city={city}
          date={date}
          selectedAbbr={selectedAbbr}
          onSelectConstellation={handleSelectConstellation}
          onClose={() => setDrawer(null)}
        />
      )}
      {drawer === "tonight" && (
        <TonightDrawer
          city={city}
          date={date}
          bookmarks={bookmarks}
          onFocusConstellation={handleSelectConstellation}
          onClose={() => setDrawer(null)}
        />
      )}
      {drawer === "lessons" && (
        <LessonsDrawer activeLessonId={activeLessonId} onStartLesson={handleStartLesson} onClose={() => setDrawer(null)} />
      )}
      {drawer === "layers" && (
        <LayersDrawer layers={layers} onChange={setLayers} onClose={() => setDrawer(null)} />
      )}
      {drawer === "bookmarks" && (
        <BookmarksDrawer
          bookmarks={bookmarks}
          onOpen={(b) => (b.kind === "star" ? handleSelectStar(b.id) : handleSelectConstellation(b.id))}
          onRemove={(b) => handleToggleBookmark({ kind: b.kind, id: b.id, label: b.label })}
          onClose={() => setDrawer(null)}
        />
      )}

      {selected && (
        <InspectorDrawer
          selected={selected}
          city={city}
          date={date}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onSelectStar={handleSelectStar}
          onFocusConstellation={handleSelectConstellation}
          onClose={() => setSelected(null)}
        />
      )}

      <BottomDock
        city={city}
        date={date}
        playing={playing}
        speedMultiplier={speedMultiplier}
        telemetry={telemetry}
        onChangeCity={setCity}
        onUseGeolocation={handleGeolocation}
        onChangeDate={setDate}
        onTogglePlay={() => setPlaying((p) => !p)}
        onChangeSpeed={setSpeedMultiplier}
      />

      <CommandPalette open={paletteOpen} onSelect={handlePaletteSelect} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
