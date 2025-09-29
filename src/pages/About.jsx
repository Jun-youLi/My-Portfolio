// About.jsx — fixes:
// 1) Move Resume button above the pinned CourseRail to avoid it showing during the horizontal scroll
// 2) Safe fallbacks if profile picture or resume URL is missing
// 3) Wrap CourseRail in a full-height section to prevent extra vertical scroll

import AnimatedPage from "../components/AnimatedPage";
import SectionTitle from "../components/SectionTitle";
import SkillCloud from "../components/SkillCloud";
import CourseRail from "../components/CourseRail";
import { profile } from "../data/profile";

// If you put /profile.jpg in public/, Vite can serve it via absolute path.
// We add a defensive fallback in case it's missing.
const AVATAR_SRC = "/profile.jpg";

export default function About() {
  const edu = profile.education?.[0];
  const hasResume = Boolean(profile?.links?.resumePdf);

  return (
    // keep noTransform so GSAP pin in CourseRail stays stable
    <AnimatedPage noTransform>
      <SectionTitle
        title="About Me"
        subtitle={`${profile.name} • ${profile.location ?? "Toronto, ON"}`}
      />

      {/* Top bio row */}
      <div className="about-wrap">
        <img
          className="avatar"
          src={AVATAR_SRC}
          alt={`${profile.name} headshot`}
          onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} // hide if missing
        />
        <p className="about-text">{profile.summary}</p>

        {/* Actions: put resume here so it doesn't appear underneath the pinned rail */}
        <div className="about-actions">
          {hasResume && (
            <a
              className="btn primary"
              href={profile.links.resumePdf}
              target="_blank"
              rel="noreferrer"
              aria-label="Open resume as PDF"
            >
              📄 Download Resume
            </a>
          )}
        </div>
      </div>

      <h2 className="h2">Skills</h2>
      <SkillCloud groups={profile.skills} />

      {/* Pinned, fullscreen horizontal course rail */}
      <section className="rail-section" aria-label="Relevant courses (horizontal)">
        <CourseRail title="Relevant Courses" courses={edu?.courses || []} />
      </section>
    </AnimatedPage>
  );
}

