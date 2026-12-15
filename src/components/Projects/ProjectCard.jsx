import { m, useReducedMotion, useSpring } from "framer-motion";
import Icon from "../Icon";

const imageVariants = {
  hidden: { clipPath: "inset(0 0 100% 0 round 16px)" },
  visible: {
    clipPath: "inset(0 0 0% 0 round 16px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};
const tiltSpring = { stiffness: 150, damping: 20 };
const MAX_TILT = 5;

const ProjectCard = ({ item }) => {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);

  const handlePointerMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 2 * MAX_TILT);
    rotateX.set((0.5 - (e.clientY - box.top) / box.height) * 2 * MAX_TILT);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <m.article
      className="project"
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div
        className="project-image"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <m.div
          variants={imageVariants}
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
        >
          <img
            src={item.image}
            srcSet={`${item.imageSmall} 720w, ${item.image} 1440w`}
            sizes="(max-width: 860px) 90vw, 620px"
            alt={`${item.name} home page on a laptop`}
            width="1440"
            height="960"
            loading="lazy"
          />
        </m.div>
      </div>
      <div className="project-details">
        <h3>{item.name}</h3>
        <p className="project-description">{item.description}</p>
        <p className="project-stack">{item.techStack.join(", ")}</p>
        <div className="project-links">
          <a
            href={item.website}
            className="primary-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View site: ${item.name}`}
          >
            View site <Icon name="external" />
          </a>
          <a
            href={item.github}
            className="secondary-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View code: ${item.name}`}
          >
            View code <Icon name="github" />
          </a>
        </div>
      </div>
    </m.article>
  );
};

export default ProjectCard;
