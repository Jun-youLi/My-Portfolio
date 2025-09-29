import { motion } from "framer-motion";

export default function ServiceCard({ icon = "💡", title, desc, i = 0 }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: i * 0.06, duration: 0.5 }}
      className="card service"
    >
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </motion.div>
  );
}
