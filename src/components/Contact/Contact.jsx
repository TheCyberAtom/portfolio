import { userData } from "../../constants/userData";
import Icon from "../Icon";
import ContactForm from "./ContactForm";
import "./Contact.css";

const { contactData, socials, name } = userData;

const Contact = () => (
  <section className="section" id="contact">
    <div className="contact">
      <div>
        <h2 className="section-title">{contactData.title}</h2>
        <p className="section-desc">{contactData.desc}</p>
        <ul className="contact-links">
          <li>
            <a href={`mailto:${socials.email}`}>
              <Icon name="email" /> {socials.email}
            </a>
          </li>
          <li>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="linkedin" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={socials.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" /> GitHub
            </a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </div>
    <p className="copyright">
      &copy; {new Date().getFullYear()} {name}
    </p>
  </section>
);

export default Contact;
