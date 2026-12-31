import * as THREE from "three";
import {
  equatorialToHorizontal,
  getSunAndMoonHor,
  horizontalToCartesian,
  makeObserver,
  raDecToSkyVector,
  SKY_RADIUS,
} from "../astro/coordinates";
import { CONSTELLATION_FIGURES } from "../data/figures";
import { IAU_BY_ABBR } from "../data/iau";
import { STAR_BY_ID, STAR_CATALOG } from "../data/stars";
import { animateCameraFocus, type ViewAngles } from "../motion/cameraChoreography";
import type { CityPreset, SelectedSkyObject, SkyLayerState } from "../types/astro";
import { computeSolarSystem } from "../astro/solarSystem";
import { createAsterismLayer, type AsterismRig } from "./asterismLayer";
import { createAtmosphereDome, type AtmosphereDomeRig } from "./atmosphereDome";
import { createBackgroundStarfield } from "./backgroundStars";
import { createCatalogStars, type CatalogStarsRig } from "./catalogStars";
import { createConstellationLines, type ConstellationLinesRig, type ProjectedStar } from "./constellationLayer";
import { createDeepSkyLayer, type DeepSkyRig } from "./deepSkyLayer";
import { disposeSceneTree } from "./dispose";
import { createSkyGrids, type SkyGridRig } from "./grids";
import { createSolarSystemLayer, type SolarSystemRig } from "./solarSystemLayer";

export interface ScreenLabel {
  id: string;
  text: string;
  x: number;
  y: number;
  kind: "constellation" | "cardinal";
  active: boolean;
}

export interface SkyTelemetry {
  sunAltDeg: number;
  moonAltDeg: number;
  visibleConstellations: number;
  lookAltDeg: number;
  lookAzDeg: number;
}

const CARDINALS = [
  { id: "N", label: "N", azDeg: 0 },
  { id: "NE", label: "NE", azDeg: 45 },
  { id: "E", label: "E", azDeg: 90 },
  { id: "SE", label: "SE", azDeg: 135 },
  { id: "S", label: "S", azDeg: 180 },
  { id: "SW", label: "SW", azDeg: 225 },
  { id: "W", label: "W", azDeg: 270 },
  { id: "NW", label: "NW", azDeg: 315 },
];

export class SkyEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(62, 1, 0.1, 400);
  private readonly backgroundStars: THREE.Points;
  private readonly atmosphereDome: AtmosphereDomeRig;
  private readonly solarSystem: SolarSystemRig;
  private readonly deepSky: DeepSkyRig;
  private readonly asterisms: AsterismRig;
  private readonly grids: SkyGridRig;
  private readonly lines: ConstellationLinesRig;
  private readonly stars: CatalogStarsRig;
  private readonly raycaster = new THREE.Raycaster();
  private readonly starPositions = new Map<string, ProjectedStar>();
  private readonly angles: ViewAngles = { yaw: Math.PI * 0.45, pitch: 0.42, fov: 62 };

  private city: CityPreset;
  private date: Date;
  private layers: SkyLayerState;
  private selected: SelectedSkyObject | null = null;
  private hoveredAbbr: string | null = null;
  private rafId: number | null = null;
  private dragging = false;
  private dragMoved = false;
  private lastPointer = { x: 0, y: 0 };
  private disposed = false;

  private readonly onSelect: (obj: SelectedSkyObject | null) => void;
  private readonly onLabels: (labels: ScreenLabel[]) => void;
  private readonly onTelemetry: (tel: SkyTelemetry) => void;

  constructor(
    canvas: HTMLCanvasElement,
    initialCity: CityPreset,
    initialDate: Date,
    initialLayers: SkyLayerState,
    callbacks: {
      onSelect: (obj: SelectedSkyObject | null) => void;
      onLabels: (labels: ScreenLabel[]) => void;
      onTelemetry: (tel: SkyTelemetry) => void;
    }
  ) {
    this.city = initialCity;
    this.date = initialDate;
    this.layers = initialLayers;
    this.onSelect = callbacks.onSelect;
    this.onLabels = callbacks.onLabels;
    this.onTelemetry = callbacks.onTelemetry;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !initialLayers.reducedGraphics, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, initialLayers.reducedGraphics ? 1 : 2));
    this.scene.background = new THREE.Color(0x04070d);

    this.atmosphereDome = createAtmosphereDome();
    this.backgroundStars = createBackgroundStarfield();
    this.solarSystem = createSolarSystemLayer();
    this.deepSky = createDeepSkyLayer();
    this.asterisms = createAsterismLayer();
    this.grids = createSkyGrids();
    this.lines = createConstellationLines();
    this.stars = createCatalogStars();

    this.scene.add(this.atmosphereDome.mesh);
    this.scene.add(this.backgroundStars);
    this.scene.add(this.grids.horizonGroup);
    this.scene.add(this.grids.altAzGrid);
    this.scene.add(this.grids.eclipticRing);
    this.scene.add(this.deepSky.group);
    this.scene.add(this.asterisms.group);
    this.scene.add(this.lines.group);
    this.scene.add(this.solarSystem.group);
    this.scene.add(this.stars.points);
    this.scene.add(this.stars.hitGroup);

    this.recomputeSky();
    this.applyCamera();

    window.addEventListener("resize", this.handleResize);
    canvas.addEventListener("pointerdown", this.handlePointerDown);
    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pointerup", this.handlePointerUp);
    canvas.addEventListener("wheel", this.handleWheel, { passive: false });
    this.handleResize();

    this.rafId = requestAnimationFrame(this.loop);
  }

  private handleResize = (): void => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, this.layers.reducedGraphics ? 1 : 2)
    );
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  private handlePointerDown = (e: PointerEvent): void => {
    this.dragging = true;
    this.dragMoved = false;
    this.lastPointer = { x: e.clientX, y: e.clientY };
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    const dx = e.clientX - this.lastPointer.x;
    const dy = e.clientY - this.lastPointer.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
    this.lastPointer = { x: e.clientX, y: e.clientY };
    const sens = (this.angles.fov / 62) * 0.0042;
    this.angles.yaw -= dx * sens;
    this.angles.pitch = Math.max(-0.25, Math.min(Math.PI * 0.49, this.angles.pitch + dy * sens));
    this.applyCamera();
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.dragging = false;
    if (this.dragMoved) return;
    this.pickAt(e.clientX, e.clientY);
  };

  private handleWheel = (e: WheelEvent): void => {
    e.preventDefault();
    this.angles.fov = Math.max(24, Math.min(92, this.angles.fov + e.deltaY * 0.03));
    this.applyCamera();
  };

  private pickAt(clientX: number, clientY: number): void {
    const ndc = new THREE.Vector2(
      (clientX / window.innerWidth) * 2 - 1,
      -(clientY / window.innerHeight) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.stars.hitGroup.children, false);
    if (hits.length > 0) {
      const starId = hits[0].object.userData.starId as string | undefined;
      if (starId) {
        this.onSelect({ kind: "star", id: starId });
        return;
      }
    }
    this.onSelect(null);
  }

  private applyCamera(): void {
    // Spherical look direction inside the celestial sphere.
    const cosP = Math.cos(this.angles.pitch);
    const dir = new THREE.Vector3(
      Math.sin(this.angles.yaw) * cosP,
      Math.sin(this.angles.pitch),
      -Math.cos(this.angles.yaw) * cosP
    );
    this.camera.position.set(0, 0, 0);
    this.camera.fov = this.angles.fov;
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(dir);
  }

  updateState(city: CityPreset, date: Date, layers: SkyLayerState, selected: SelectedSkyObject | null): void {
    const skyDirty =
      city.id !== this.city.id ||
      Math.abs(date.getTime() - this.date.getTime()) > 1000 ||
      selected?.id !== this.selected?.id ||
      selected?.kind !== this.selected?.kind;
    this.city = city;
    this.date = date;
    this.layers = layers;
    this.selected = selected;

    this.lines.group.visible = layers.lines;
    this.grids.altAzGrid.visible = layers.grid;
    this.grids.eclipticRing.visible = layers.ecliptic;
    this.grids.horizonGroup.visible = layers.horizon;
    this.backgroundStars.visible = layers.milkyWay;
    this.stars.material.uniforms.uTwinkle.value = layers.reducedGraphics ? 0 : 0.85;
    if (skyDirty) this.recomputeSky();
  }

  private recomputeSky(): void {
    const observer = makeObserver(this.city);
    this.starPositions.clear();
    for (const star of STAR_CATALOG) {
      const proj = raDecToSkyVector(star.raHours, star.decDeg, this.date, observer, SKY_RADIUS);
      this.starPositions.set(star.id, {
        id: star.id,
        position: new THREE.Vector3(proj.x, proj.y, proj.z),
        altDeg: proj.altDeg,
        azDeg: proj.azDeg,
      });
    }

    const selStarId = this.selected?.kind === "star" ? this.selected.id : null;
    const selAbbr =
      this.selected?.kind === "constellation"
        ? this.selected.id
        : selStarId
        ? STAR_BY_ID.get(selStarId)?.constellation ?? null
        : null;

    this.stars.sync(this.starPositions, selStarId);
    this.lines.updatePositions(this.starPositions, selAbbr, this.hoveredAbbr);
    this.asterisms.sync(this.starPositions);
    this.deepSky.sync(this.city, this.date);
    const solarBodies = computeSolarSystem(this.date, this.city);
    this.solarSystem.sync(solarBodies);

    // Subtle Rayleigh twilight sky dome shift based on real Sun position.
    const { sun, moon } = getSunAndMoonHor(this.date, observer);
    const sunVec = horizontalToCartesian(sun.altDeg, sun.azDeg, 1);
    this.atmosphereDome.update(sun.altDeg, new THREE.Vector3(sunVec.x, sunVec.y, sunVec.z));

    let visibleCount = 0;
    for (const fig of CONSTELLATION_FIGURES) {
      const h = equatorialToHorizontal(fig.centerRaHours, fig.centerDecDeg, this.date, observer);
      if (h.altDeg > 0) visibleCount++;
    }

    const azDeg = (((this.angles.yaw * 180) / Math.PI) % 360 + 360) % 360;
    const altDeg = (this.angles.pitch * 180) / Math.PI;
    this.onTelemetry({
      sunAltDeg: sun.altDeg,
      moonAltDeg: moon.altDeg,
      visibleConstellations: visibleCount,
      lookAltDeg: altDeg,
      lookAzDeg: azDeg,
    });
  }

  focusConstellation(abbr: string): void {
    const fig = CONSTELLATION_FIGURES.find((f) => f.abbr === abbr);
    if (!fig) return;
    const obs = makeObserver(this.city);
    const hor = equatorialToHorizontal(fig.centerRaHours, fig.centerDecDeg, this.date, obs);
    const yaw = (hor.azDeg * Math.PI) / 180;
    const pitch = Math.max(0.06, Math.min(Math.PI * 0.45, (hor.altDeg * Math.PI) / 180));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animateCameraFocus(this.angles, { yaw, pitch, fov: 48 }, () => this.applyCamera(), reduced);
  }

  focusStar(starId: string): void {
    const star = STAR_BY_ID.get(starId);
    if (!star) return;
    const obs = makeObserver(this.city);
    const hor = equatorialToHorizontal(star.raHours, star.decDeg, this.date, obs);
    const yaw = (hor.azDeg * Math.PI) / 180;
    const pitch = Math.max(0.02, Math.min(Math.PI * 0.47, (hor.altDeg * Math.PI) / 180));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animateCameraFocus(this.angles, { yaw, pitch, fov: 38 }, () => this.applyCamera(), reduced);
  }

  resetHorizonView(): void {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animateCameraFocus(this.angles, { yaw: 0, pitch: 0.36, fov: 62 }, () => this.applyCamera(), reduced);
  }

  private projectLabels(): void {
    const labels: ScreenLabel[] = [];
    const w = window.innerWidth;
    const h = window.innerHeight;
    const tmp = new THREE.Vector3();
    const obs = makeObserver(this.city);

    if (this.layers.horizon) {
      for (const c of CARDINALS) {
        const pt = horizontalToCartesian(1.5, c.azDeg, SKY_RADIUS - 1);
        tmp.set(pt.x, pt.y, pt.z).project(this.camera);
        if (tmp.z < 1 && tmp.x >= -1.05 && tmp.x <= 1.05 && tmp.y >= -1.05 && tmp.y <= 1.05) {
          labels.push({
            id: `card-${c.id}`,
            text: c.label,
            x: (tmp.x * 0.5 + 0.5) * w,
            y: (-tmp.y * 0.5 + 0.5) * h,
            kind: "cardinal",
            active: false,
          });
        }
      }
    }

    if (this.layers.labels) {
      const selAbbr =
        this.selected?.kind === "constellation"
          ? this.selected.id
          : this.selected?.kind === "star"
          ? STAR_BY_ID.get(this.selected.id)?.constellation ?? null
          : null;

      for (const fig of CONSTELLATION_FIGURES) {
        const v = raDecToSkyVector(fig.centerRaHours, fig.centerDecDeg, this.date, obs, SKY_RADIUS);
        if (v.altDeg < -2 && fig.abbr !== selAbbr) continue;
        tmp.set(v.x, v.y, v.z).project(this.camera);
        if (tmp.z < 1 && tmp.x >= -0.95 && tmp.x <= 0.95 && tmp.y >= -0.95 && tmp.y <= 0.95) {
          labels.push({
            id: fig.abbr,
            text: IAU_BY_ABBR.get(fig.abbr)?.name ?? fig.abbr,
            x: (tmp.x * 0.5 + 0.5) * w,
            y: (-tmp.y * 0.5 + 0.5) * h,
            kind: "constellation",
            active: fig.abbr === selAbbr,
          });
        }
      }
    }

    this.onLabels(labels);
  }

  private loop = (nowMs: number): void => {
    if (this.disposed) return;
    this.stars.material.uniforms.uTime.value = nowMs * 0.001;
    const bgMat = this.backgroundStars.material as THREE.ShaderMaterial;
    bgMat.uniforms.uTime.value = nowMs * 0.001;

    this.renderer.render(this.scene, this.camera);
    this.projectLabels();
    this.rafId = requestAnimationFrame(this.loop);
  };

  dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerup", this.handlePointerUp);
    disposeSceneTree(this.scene);
    this.renderer.dispose();
  }
}
