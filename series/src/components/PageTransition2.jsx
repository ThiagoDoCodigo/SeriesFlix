import { motion } from "framer-motion";
import PropTypes from "prop-types";

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.5 } },
};
const PageTransition2 = ({ children }) => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      style={{ transition: "position 0.5s ease" }}
      className="w-full absolute top-0 left-0"
    >
      {children}
    </motion.div>
  );
};

PageTransition2.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PageTransition2;
