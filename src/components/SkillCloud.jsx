// Interactive skill chips with live search + category filter.

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function SkillCloud({ groups }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState("all");

  // Flatten skills while preserving group info for filtering
  const items = useMemo(() => {
    const out = [];
    Object.entries(groups).forEach(([group, arr]) =>
      arr.forEach((name) => out.push({ group, name }))
    );
    return out;
  }, [groups]);

  const filtered = items.filter(
    s =>
      (active === "all" || s.group === active) &&
      s.name.toLowerCase().includes(q.toLowerCase())
  );

  const cats = ["all", ...Object.keys(groups)];

  return (
    <div>
      <div className="skill-controls">
        <input
          className="input"
          placeholder="Search skills…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="tabs">
          {cats.map((c) => (
            <button
              key={c}
              className={`tab ${active === c ? "is-active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="skills">
        {filtered.map((s, i) => (
          <motion.span
            key={`${s.group}-${s.name}-${i}`}
            className="tag"
            initial={{ y: 8, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.02 }}
            title={s.group}
          >
            {s.name}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
