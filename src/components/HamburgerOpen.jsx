import { motion } from "framer-motion";

const HamburgerOpen = ({ isOpen, handleChange }) => {
  motion;
  const topVariant = {
    closed: {
      y: 0,
    },
    open: {
      y: 8.5,
      transition: { duration: 0.3 },
    },
  };
  const bottomVariant = {
    closed: {
      y: 0,
    },
    open: {
      y: -8.5,
      transition: { duration: 0.3 },
    },
  };

  const middleVariant = {
    closed: {
      opacity: 1,
    },
    open: {
      opacity: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.button
      className="flex justify-center items-center flex-col gap-1.5 p-0 cursor-pointer bg-transparent outline-0"
      onClick={() => handleChange(!isOpen)}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        className="w-6 h-0.5 origin-center rounded-full bg-secondary"
        variants={topVariant}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
      ></motion.div>
      <motion.div
        className="w-6 h-0.5 origin-center rounded-full bg-secondary"
        variants={middleVariant}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
      ></motion.div>
      <motion.div
        className="w-6 h-0.5 origin-center rounded-full bg-secondary"
        variants={bottomVariant}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
      ></motion.div>
    </motion.button>
  );
};
export default HamburgerOpen;
