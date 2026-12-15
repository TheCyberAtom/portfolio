import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import CustomOptions from "../../customise/CustomOptions";
import Icon from "../Icon";
import { useActiveSection } from "./useActiveSection";
import "./Navbar.css";

const items = [
  { id: "home", label: "Home", icon: "home" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "expedu", label: "Experience", icon: "work" },
  { id: "projects", label: "Projects", icon: "laptop" },
  { id: "contact", label: "Contact", icon: "email" },
];
const sectionIds = items.map((item) => item.id);

const Navbar = () => {
  const [isHidden, setIsHidden] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const navRef = useRef(null);
  const themeButtonRef = useRef(null);

  // Hide while scrolling down, show again on the way up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const difference = y - lastY.current;
    if (Math.abs(difference) > 50) {
      setIsHidden(difference > 0);
      lastY.current = y;
    }
  });

  useEffect(() => {
    if (!isThemeOpen) return;
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setIsThemeOpen(false);
      themeButtonRef.current.focus();
    };
    const handlePointerDown = (e) => {
      if (!navRef.current.contains(e.target)) setIsThemeOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isThemeOpen]);

  return (
    <nav
      ref={navRef}
      className={isHidden && !isThemeOpen ? "navbar is-hidden" : "navbar"}
      aria-label="Main"
      onFocus={() => setIsHidden(false)}
    >
      <div className="navbar-bar">
        <ul className="navbar-items">
          {items.map(({ id, label, icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="navbar-link"
                aria-current={activeId === id ? "true" : undefined}
              >
                {activeId === id && (
                  <motion.span
                    layoutId="navbar-pill"
                    layoutDependency={activeId}
                    className="navbar-pill"
                    transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
                  />
                )}
                <Icon name={icon} />
                <span className="navbar-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <button
          ref={themeButtonRef}
          type="button"
          className="theme-button"
          aria-label="Customise theme"
          aria-expanded={isThemeOpen}
          onClick={() => setIsThemeOpen((open) => !open)}
        >
          <Icon name="palette" />
        </button>
      </div>
      <AnimatePresence>
        {isThemeOpen && (
          <motion.div
            className="theme-panel"
            initial={{ opacity: 0, x: "-50%", y: -12 }}
            animate={{ opacity: 1, x: "-50%", y: 0 }}
            exit={{ opacity: 0, x: "-50%", y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <CustomOptions />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
