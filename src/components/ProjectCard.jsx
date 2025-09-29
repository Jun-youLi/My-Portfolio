import { motion } from "framer-motion";

export default function ProjectCard({ img = "/project.png", title, desc, tags = [] }) {
  return (
    <motion.article
      whileHover={{ y: -6, rotateX: 1 }}
      whileTap={{ scale: 0.98 }}
      className="card"
    >
      <div className="card-img" style={{ backgroundImage: `url(${img})` }} />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="tags">
          {tags.map((t, i) => (
            <span key={i} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
