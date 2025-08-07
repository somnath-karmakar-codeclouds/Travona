// src/components/Layout/PageWrapper.jsx
import { motion } from 'framer-motion';
import PlaneImg from '../../assets/images/plane.png';

const pageVariants = {
  initial: { x: '-100vw', opacity: 0 },
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
  exit: {
    x: '100vw',
    opacity: 0,
    transition: { duration: 0.8, ease: 'easeIn' },
  },
};

const planeVariants = {
  initial: { x: '-100vw', y: -40, rotate: -15 },
  animate: {
    x: '100vw',
    y: -40,
    rotate: 15,
    transition: { duration: 1.2, ease: 'easeInOut' },
  },
};

const PageWrapper = ({ children }) => {
  return (
    <div className="relative overflow-hidden min-h-screen bg-white">
      {/* Flying Plane */}
      <motion.img
        src={PlaneImg}
        alt="Plane"
        className="w-80 absolute top-10 left-0 z-50 pointer-events-none"
        variants={planeVariants}
        initial="initial"
        animate="animate"
      />

      {/* Page Content Slide-in/out */}
      <motion.div
        className="relative z-10"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PageWrapper;
