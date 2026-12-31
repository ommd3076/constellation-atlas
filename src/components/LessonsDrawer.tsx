import { useEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import { GUIDED_LESSONS } from "../data/lessons";
import { animateDrawerReveal } from "../motion/panelMotion";
import type { GuidedLesson } from "../types/astro";

interface LessonsDrawerProps {
  activeLessonId: string | null;
  onStartLesson: (lesson: GuidedLesson) => void;
  onClose: () => void;
}

export function LessonsDrawer({
  activeLessonId,
  onStartLesson,
  onClose,
}: LessonsDrawerProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    animateDrawerReveal(ref.current);
  }, []);

  return (
    <aside ref={ref} className="drawer left" aria-label="Guided sky lessons">
      <div className="drawer-header">
        <h2>Guided Sky Lessons</h2>
        <button type="button" className="icon-btn" aria-label="Close lessons drawer" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="drawer-body">
        {GUIDED_LESSONS.map((lesson) => (
          <article
            key={lesson.id}
            className={`lesson-card ${activeLessonId === lesson.id ? "active" : ""}`}
          >
            <span className="mono" style={{ fontSize: "0.7rem", color: "var(--brass)" }}>
              Chapter {lesson.chapter}
            </span>
            <h3 style={{ fontSize: "1.15rem" }}>{lesson.title}</h3>
            <p style={{ fontSize: "0.84rem", color: "var(--ink-secondary)" }}>{lesson.summary}</p>
            <p style={{ fontSize: "0.78rem", color: "var(--ink-muted)" }}>{lesson.observationPrompt}</p>
            <button
              type="button"
              className="obs-btn"
              style={{ width: "fit-content" }}
              onClick={() => onStartLesson(lesson)}
            >
              Fly to Chapter <ArrowRight size={14} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </aside>
  );
}
