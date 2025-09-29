// AnimatedPage: allow opting out of transform to keep GSAP pin stable.
import { motion } from "framer-motion";

const variantsWithTransform = {
  initial: { opacity: 0, y: 12 },
  enter:   { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -12 }
};

const variantsNoTransform = {
  initial: { opacity: 0 },
  enter:   { opacity: 1 },
  exit:    { opacity: 0 }
};

export default function AnimatedPage({ children, noTransform = false }) {
  const variants = noTransform ? variantsNoTransform : variantsWithTransform;
  return (
    <motion.main
      className="page"
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{ duration: 0.45, ease: "easeOut" }}
      // Ensure GSAP sections inside can overflow properly
      style={{ overflow: "visible" }}
    >
      {children}
    </motion.main>
  );
}
