import { useRef } from "react";
import { m, useReducedMotion, useScroll } from "framer-motion";

const Timeline = ({ items }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });

  return (
    <m.div
      ref={ref}
      className="timeline"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="timeline-track">
        <m.div
          className="timeline-progress"
          style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
        />
      </div>
      <ol>
        {items.map(({ id, title, organisation, year, points, image }) => (
          <li key={id} className="timeline-item">
            <p className="timeline-year">{year}</p>
            <div className="timeline-logo">
              <img src={image} alt="" width="44" height="44" loading="lazy" />
            </div>
            <div>
              <h3>{title}</h3>
              <p className="timeline-organisation">{organisation}</p>
              {points && (
                <ul className="timeline-points">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </m.div>
  );
};

export default Timeline;
