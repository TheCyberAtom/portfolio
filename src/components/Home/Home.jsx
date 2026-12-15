import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { userData } from "../../constants/userData";
import Icon from "../Icon";
import "./Home.css";

const links = [
  { icon: "github", label: "GitHub", href: userData.socials.github },
  { icon: "linkedin", label: "LinkedIn", href: userData.socials.linkedin },
  { icon: "email", label: "Email", href: `mailto:${userData.socials.email}` },
];

const glowSpring = { stiffness: 60, damping: 18 };

const Home = () => {
  const reduceMotion = useReducedMotion();
  const x = useSpring(78, glowSpring);
  const y = useSpring(26, glowSpring);
  const glowX = useMotionTemplate`${x}%`;
  const glowY = useMotionTemplate`${y}%`;

  // The lit part of the grid follows a mouse; on touch it stays in place.
  const handlePointerMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - box.left) / box.width) * 100);
    y.set(((e.clientY - box.top) / box.height) * 100);
  };

  return (
    <section className="home" id="home" onPointerMove={handlePointerMove}>
      <div className="grid-lines" />
      <motion.div
        className="grid-lines grid-lit"
        style={{ "--glow-x": glowX, "--glow-y": glowY }}
      />
      <div className="home-content">
        <h1 className="home-name">{userData.name}</h1>
        <div className="home-details">
          <div className="home-intro">
            <p className="home-role">
              {userData.role}, {userData.location}
            </p>
            <p>{userData.intro}</p>
          </div>
          <div className="home-actions">
            <div className="home-buttons">
              <a href="#projects" className="primary-button">
                See my projects
              </a>
              <a
                href={userData.resume}
                className="secondary-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume <Icon name="download" />
              </a>
            </div>
            <ul className="home-links">
              {links.map(({ icon, label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Icon name={icon} /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
