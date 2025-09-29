// Services mapped from skill domains—hover reveals; click toggles expanded info.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedPage from "../components/AnimatedPage";
import SectionTitle from "../components/SectionTitle";

const base = [
  { icon: "💻", title: "Web Apps", lines: ["SPA, REST/JSON", "Auth & roles", "Dashboards & charts"] },
  { icon: "⚙️", title: "Backend APIs", lines: ["Flask/Node", "Clean layers", "Basic tests"] },
  { icon: "📈", title: "Data Visualization", lines: ["Chart.js", "Insightful UX"] },
  { icon: "🤖", title: "AI Prototyping", lines: ["Prompting", "LLM features", "Workflow tooling"] },
];

export default function Services() {
  const [open, setOpen] = useState(null);
  return (
    <AnimatedPage>
      <SectionTitle title="Services" subtitle="Hover to preview • Click to expand" />
      <div className="grid">
        {base.map((s, i) => (
          <motion.div
            key={s.title}
            className="card service"
            whileHover={{ y: -6 }}
            onClick={() => setOpen(open === s.title ? null : s.title)}
          >
            <div className="icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <ul className="bullets">
              {s.lines.map(l => <li key={l}>{l}</li>)}
            </ul>
            <AnimatePresence>
              {open === s.title && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="muted"
                  style={{ marginTop: 10 }}
                >
                  Real examples on request (repo links, code walkthroughs, and small demos).
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </AnimatedPage>
  );
}
