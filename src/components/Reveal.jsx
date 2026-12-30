import { motion } from 'framer-motion';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const maskParentVariants = {
  hidden: {},
  visible: { transition: {} },
};

const maskChildVariants = {
  hidden: { y: '105%', opacity: 0.2 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, delay, ease: LUXURY_EASE },
  }),
};

export function RevealUp({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RevealMask({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      style={{ overflow: 'hidden' }}
      className={className}
      variants={maskParentVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      <motion.div variants={maskChildVariants} custom={delay}>
        {children}
      </motion.div>
    </motion.div>
  );
}

export function RevealLine({ delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.0, delay, ease: LUXURY_EASE }}
      style={{ transformOrigin: 'left center' }}
    />
  );
}
