// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const XClose = ({ isOpen, handleChange }) => {
  const firstLine = {
    close: {
      rotate: 0,
      transition: { duration: 0.3 },
    },
    open: {
      y: 8.5,
      rotate: 45,
      transition: { duration: 0.3 },
    },
  };

  const secondLine = {
    close: {
      rotate: 0,
      transition: { duration: 0.3 },
    },
    open: {
      y: -8.5,
      rotate: -45,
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
        className="w-6 h-0.5 origin-center rounded-full bg-primary"
        variants={firstLine}
        animate={isOpen ? "open" : "close"}
        exit="close"
      ></motion.div>
      <motion.div
        className="w-6 h-0.5 origin-center rounded-full bg-secondary"
        initial="closed"
        animate={isOpen ? "open" : "closed"}
      ></motion.div>
      <motion.div
        className="w-6 h-0.5 origin-center rounded-full bg-primary"
        variants={secondLine}
        animate={isOpen ? "open" : "close"}
        exit="close"
      ></motion.div>
    </motion.button>
  );
};
export default XClose;
