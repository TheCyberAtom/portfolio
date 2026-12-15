import { userData } from "../../constants/userData";
import "./Skills.css";

const Skills = () => (
  <section className="section" id="skills">
    <h2 className="section-title">{userData.skillsData.title}</h2>
    <p className="section-desc">{userData.skillsData.desc}</p>
    <div className="skill-groups">
      {userData.skillsData.groups.map(({ name, items }) => (
        <div key={name} className="skill-group">
          <h3>{name}</h3>
          <ul className="skill-items">
            {items.map((item) => (
              <li key={item.name} className="skill-item">
                {item.mono ? (
                  <span
                    className="skill-icon skill-icon-mono"
                    style={{ maskImage: `url("${item.image}")` }}
                  />
                ) : (
                  <img className="skill-icon" src={item.image} alt="" />
                )}
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
