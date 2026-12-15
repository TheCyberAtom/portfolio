import { motion } from "framer-motion";
import { userData } from "../../constants/userData";
import "./Skills.css";

const listVariants = { visible: { transition: { staggerChildren: 0.06 } } };
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const Skills = () => (
  <section className="section" id="skills">
    <h2 className="section-title">{userData.skillsData.title}</h2>
    <p className="section-desc">{userData.skillsData.desc}</p>
    <div className="skill-groups">
      {userData.skillsData.groups.map(({ name, items }) => (
        <div key={name} className="skill-group">
          <h3>{name}</h3>
          <motion.ul
            className="skill-items"
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            {items.map((item) => (
              <motion.li
                key={item.name}
                className="skill-item"
                variants={itemVariants}
              >
                {item.mono ? (
                  <span
                    className="skill-icon skill-icon-mono"
                    style={{ maskImage: `url("${item.image}")` }}
                  />
                ) : (
                  <img className="skill-icon" src={item.image} alt="" />
                )}
                {item.name}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
