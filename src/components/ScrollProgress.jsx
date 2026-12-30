import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });
  const dotTop = useTransform(smooth, [0, 1], ['0%', '100%']);

  return (
    <div className="scroll-thread" aria-hidden="true">
      <div className="scroll-thread-track">
        <motion.div className="scroll-thread-fill" style={{ scaleY: smooth }} />
        <motion.div className="scroll-thread-dot" style={{ top: dotTop }} />
      </div>
    </div>
  );
}
