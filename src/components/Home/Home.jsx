import { userData } from "../../constants/userData";
import Icon from "../Icon";
import "./Home.css";

const links = [
  { icon: "github", label: "GitHub", href: userData.socials.github },
  { icon: "linkedin", label: "LinkedIn", href: userData.socials.linkedin },
  { icon: "email", label: "Email", href: `mailto:${userData.socials.email}` },
];

const Home = () => (
  <section className="home" id="home">
    <div className="grid-lines" />
    <div className="grid-lines grid-lit" />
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

export default Home;
