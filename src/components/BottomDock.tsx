import { MapPin, Pause, Play } from "lucide-react";
import { CITY_PRESETS } from "../astro/cities";
import { skyConditionLabel } from "../astro/format";
import type { SkyTelemetry } from "../scene/SkyEngine";
import type { CityPreset } from "../types/astro";

interface BottomDockProps {
  city: CityPreset;
  date: Date;
  playing: boolean;
  speedMultiplier: number;
  telemetry: SkyTelemetry | null;
  onChangeCity: (city: CityPreset) => void;
  onUseGeolocation: () => void;
  onChangeDate: (next: Date) => void;
  onTogglePlay: () => void;
  onChangeSpeed: (mult: number) => void;
}

function toDatetimeLocalUtc(d: Date): string {
  return d.toISOString().slice(0, 16);
}

export function BottomDock({
  city,
  date,
  playing,
  speedMultiplier,
  telemetry,
  onChangeCity,
  onUseGeolocation,
  onChangeDate,
  onTogglePlay,
  onChangeSpeed,
}: BottomDockProps) {
  return (
    <footer className="chrome-bottom">
      <div className="control-dock" aria-label="Observer location and time controls">
        <label htmlFor="obs-city" className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)" }}>
          Site
        </label>
        <select
          id="obs-city"
          className="obs-select"
          value={city.id}
          onChange={(e) => {
            const found = CITY_PRESETS.find((c) => c.id === e.target.value);
            if (found) onChangeCity(found);
          }}
        >
          {CITY_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.name}, {preset.country}
            </option>
          ))}
          {!CITY_PRESETS.some((p) => p.id === city.id) && (
            <option value={city.id}>{city.name}</option>
          )}
        </select>

        <button
          type="button"
          className="icon-btn"
          aria-label="Use browser geolocation"
          title="Use current GPS location"
          onClick={onUseGeolocation}
        >
          <MapPin size={14} aria-hidden="true" />
        </button>

        <label htmlFor="obs-time" className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)" }}>
          UTC
        </label>
        <input
          id="obs-time"
          type="datetime-local"
          className="obs-input tabular mono"
          value={toDatetimeLocalUtc(date)}
          onChange={(e) => {
            if (!e.target.value) return;
            const parsed = new Date(`${e.target.value}:00Z`);
            if (!Number.isNaN(parsed.getTime())) onChangeDate(parsed);
          }}
        />

        <button
          type="button"
          className="obs-btn"
          style={{ padding: "5px 10px" }}
          aria-label={playing ? "Pause sidereal time playback" : "Play sidereal time playback"}
          onClick={onTogglePlay}
        >
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
        </button>

        <select
          aria-label="Time playback speed"
          className="obs-select mono"
          value={speedMultiplier}
          onChange={(e) => onChangeSpeed(Number(e.target.value))}
        >
          <option value={1}>1×</option>
          <option value={60}>60×</option>
          <option value={600}>600×</option>
          <option value={3600}>3600×</option>
        </select>
      </div>

      {telemetry && (
        <div className="telemetry-readout tabular" aria-label="Sky telemetry">
          <span>
            Sky: <strong>{skyConditionLabel(telemetry.sunAltDeg)}</strong>
          </span>
          <span>
            Sun: <strong>{telemetry.sunAltDeg.toFixed(1)}°</strong>
          </span>
          <span>
            Visible figures: <strong>{telemetry.visibleConstellations}</strong>
          </span>
        </div>
      )}
    </footer>
  );
}
