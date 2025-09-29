// Home.jsx — Portfolio Home (meets Assignment “Home page” requirements)
// - Welcome headline + mission statement
// - Clear CTAs to About / Projects / Services / Contact
// - Resume (PDF) button opens in new tab
// - Simple animated “chips” using framer-motion
// - Internal documentation comments & accessible attributes

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import SectionTitle from "../components/SectionTitle";
import { profile } from "../data/profile";

export default function Home() {
  // Words that rotate/fade in as short tags under the summary
  const words = ["AI Student", "Web Developer", "Problem Solver"];

  // Safe fallback for mission statement if profile.mission is not provided
  const mission =
    profile.mission ??
    "I build clean, reliable web apps and AI-assisted tools that turn messy ideas into working products.";

  return (
    <AnimatedPage>
      {/* Main page landmark for accessibility */}
      <main role="main" aria-label="Home">
        {/* Big greeting + subtitle (title from profile) */}
        <SectionTitle title={`Hi, I'm ${profile.name}`} subtitle={profile.title} />

        {/* 1) Short professional summary */}
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {profile.summary}
        </motion.p>

        {/* 2) Mission statement required/recommended on Home */}
        <motion.p
          className="mission"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <strong>Mission:</strong> {mission}
        </motion.p>

        {/* 3) Animated keyword chips */}
        <motion.div
          className="typing"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          aria-label="Key skills"
        >
          {words.map((w) => (
            <motion.span
              key={w}
              className="typing-chip"
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            >
              {w}
            </motion.span>
          ))}
        </motion.div>

        {/* 4) Primary calls to action (About / Projects / Services / Contact + Resume PDF) */}
        <nav className="cta" aria-label="Primary section links">
          {/* Required: a link or button to About and/or other pages from Home */}
          <Link to="/about" className="btn primary" aria-label="Go to About Me page">
            About Me
          </Link>
          <Link to="/projects" className="btn outline" aria-label="Go to Projects page">
            View Projects
          </Link>
          <Link to="/services" className="btn ghost" aria-label="Go to Services page">
            Services
          </Link>
          <Link to="/contact" className="btn outline" aria-label="Go to Contact page">
            Contact
          </Link>

          {/* Required on About, but exposed here for convenience: resume PDF */}
          {profile?.links?.resumePdf && (
            <a
              className="btn secondary"
              href={profile.links.resumePdf}
              target="_blank"
              rel="noreferrer"
              aria-label="Open my resume PDF in a new tab"
            >
              Resume (PDF)
            </a>
          )}
        </nav>

        {/* 5) Small “as-seen-on”/trust row (optional visual polish, won’t break if empty) */}
        {Array.isArray(profile.showcase) && profile.showcase.length > 0 && (
          <section className="showcase" aria-label="Showcase">
            {profile.showcase.map((item) => (
              <img key={item.alt} src={item.src} alt={item.alt} className="showcase-logo" />
            ))}
          </section>
        )}
      </main>
    </AnimatedPage>
  );
}

