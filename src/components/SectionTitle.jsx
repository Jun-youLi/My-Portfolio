// Title with subtle reveal animation.

import { motion } from "framer-motion";

export default function SectionTitle({ title, subtitle }) {
  return (
    <header style={{ marginBottom: 18 }}>
      <motion.h1
        initial={{ y: 8, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="title"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          className="subtitle"
          initial={{ y: 6, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
}
