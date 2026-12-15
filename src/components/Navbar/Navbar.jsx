import { useRef, useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import PermPhoneMsgIcon from "@mui/icons-material/PermPhoneMsg";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import "./Navbar.css";

const Navbar = () => {
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll(0);
  const lastRef = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const difference = y - lastRef.current;
    if (Math.abs(difference) > 50) {
      setIsHidden(difference > 0);
      lastRef.current = y;
    }
  });

  return (
    <nav className="navbar" id="navbar" aria-label="Main">
      <motion.div
        className="navbar-content shimmer"
        onFocus={() => setIsHidden(false)}
        initial={{ y: -150 }}
        animate={isHidden ? "hidden" : "visible"}
        variants={{
          hidden: {
            y: "-100%",
          },
          visible: {
            y: "125%",
          },
        }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
      >
        <ul className="navbar-items">
          <li className="navbar-item">
            <a href="#home">
              <HomeIcon className="icon" />
              <span className="nav-label">Home</span>
            </a>
          </li>
          <li className="navbar-item">
            <a href="#skills">
              <PersonIcon className="icon" />
              <span className="nav-label">Skills</span>
            </a>
          </li>
          <li className="navbar-item">
            <a href="#expedu">
              <BusinessCenterIcon className="icon" />
              <span className="nav-label">Experience</span>
            </a>
          </li>
          <li className="navbar-item">
            <a href="#projects">
              <LaptopMacIcon className="icon" />
              <span className="nav-label">Projects</span>
            </a>
          </li>
          <li className="navbar-item">
            <a href="#contact">
              <PermPhoneMsgIcon className="icon" />
              <span className="nav-label">Contact</span>
            </a>
          </li>
        </ul>
      </motion.div>
    </nav>
  );
};

export default Navbar;
