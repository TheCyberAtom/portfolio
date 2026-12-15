import { useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import EditOffIcon from "@mui/icons-material/EditOff";
import { motion, AnimatePresence } from "framer-motion";
import "./Customise.css";
import CustomOptions from "./CustomOptions";

const Customise = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="edit-button"
        aria-label="Customise theme"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <EditOffIcon /> : <EditIcon />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="customise-content"
            initial={{ opacity: 0, y: 40, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 40, x: "-50%" }}
            transition={{ duration: 0.25 }}
          >
            <CustomOptions />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Customise;
