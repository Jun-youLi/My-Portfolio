// Filterable grid with modal details on click.

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectGrid({ items }) {
  const allTags = useMemo(
    () => Array.from(new Set(items.flatMap(p => p.tags))).sort(),
    [items]
  );
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState(null);

  const filtered = tag === "All" ? items : items.filter(p => p.tags.includes(tag));

  return (
    <>
      <div className="tabs" style={{ marginBottom: 12 }}>
        {["All", ...allTags].map(t => (
          <button
            key={t}
            className={`tab ${t === tag ? "is-active" : ""}`}
            onClick={() => setTag(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((p, i) => (
          <motion.article
            key={p.title}
            className="card"
            whileHover={{ y: -6, rotateX: 1 }}
            onClick={() => setOpen(p)}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="card-img" style={{ backgroundImage: `url(${p.img})` }} />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
              <div className="tags">
                {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="modal-body"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={open.img} alt={open.title} className="modal-img" />
              <h2>{open.title}</h2>
              <ul className="bullets">
                {open.details?.map(d => <li key={d}>{d}</li>)}
              </ul>
              <div className="tags" style={{ marginTop: 8 }}>
                {open.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
              <button className="btn" onClick={() => setOpen(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
