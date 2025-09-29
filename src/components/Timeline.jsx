// Simple education timeline with reveal.

import { motion } from "framer-motion";

export default function Timeline({ items = [] }) {
  return (
    <ul className="timeline">
      {items.map((e, i) => (
        <motion.li
          key={e.school + i}
          initial={{ x: -8, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <h3>{e.program}</h3>
          <p className="muted">{e.school} • {e.location}</p>
          <p className="muted">{e.time}</p>
          {e.courses?.length > 0 && (
            <details>
              <summary>Relevant Courses</summary>
              <ul className="bullets">
                {e.courses.map(c => <li key={c}>{c}</li>)}
              </ul>
            </details>
          )}
        </motion.li>
      ))}
    </ul>
  );
}
