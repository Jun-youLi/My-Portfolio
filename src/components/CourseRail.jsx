// Horizontal course timeline driven by vertical scroll (GSAP + ScrollTrigger)
// Fixes:
//  - Use pinSpacing:false to avoid leaving extra blank space after the pin.
//  - Opaque background on the pinned section (set in CSS) prevents underlying
//    content from showing through while pinned.
//  - Works with <AnimatedPage noTransform> so parent doesn't apply transforms.

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CourseRail({ title = "Relevant Courses", courses = [] }) {
  const sectionRef = useRef(null);  // pinned section (full viewport height)
  const trackRef = useRef(null);    // the wide horizontal track

  // Normalize input list
  const items = useMemo(
    () => courses.map((c, i) => ({ id: `${i}-${c}`, name: c })),
    [courses]
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // Horizontal overflow = total content width - visible width of the pinned section
    const getMaxX = () => Math.max(1, track.scrollWidth - section.clientWidth); // clamp >= 1

    // Main tween: vertical scroll distance equals horizontal overflow
    const tween = gsap.to(track, {
      x: () => -getMaxX(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getMaxX()}`,
        pin: true,
        pinSpacing: false,         // <-- no spacer; avoids long blank tail
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        // markers: true,          // uncomment for debugging
      },
    });

    // One-time stagger-in for cards
    const cards = track.querySelectorAll(".course-card");
    gsap.fromTo(
      cards,
      { y: 20, opacity: 0, rotateX: -5 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      }
    );

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      tween?.scrollTrigger?.kill();
      tween?.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="course-rail">
      <div className="rail-header">
        <h2 className="h2">{title}</h2>
        <p className="muted">Scroll to explore →</p>
      </div>

      <div ref={trackRef} className="rail-track" aria-label="Horizontal course rail">
        {/* Decorative timeline line */}
        <div className="rail-line" />
        {items.map((it, i) => (
          <article key={it.id} className="course-card" tabIndex={0}>
            <div className="dot" aria-hidden />
            <h3 className="course-name">{it.name}</h3>
            <div className="meta">
              <span className="pill">Course</span>
              <span className="pill">#{String(i + 1).padStart(2, "0")}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
