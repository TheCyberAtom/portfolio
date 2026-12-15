import SRMImg from "../assets/srm.webp";
import TCSImg from "../assets/tcs.svg";
import WissenImg from "../assets/wissen.webp";
import PortfolioImg from "../assets/portfolio-1440.webp";
import PortfolioImgSmall from "../assets/portfolio-720.webp";
import TasteTroopImg from "../assets/tastetroop-1440.webp";
import TasteTroopImgSmall from "../assets/tastetroop-720.webp";
import ReactIcon from "../assets/React.svg";
import JavaScriptIcon from "../assets/JavaScript.svg";
import JavaIcon from "../assets/Java.svg";
import SpringBootIcon from "../assets/Spring.svg";
import TailwindIcon from "../assets/Tailwind CSS.svg";
import ExpressIcon from "../assets/Express.svg";
import MongoDBIcon from "../assets/MongoDB.svg";
import TypeScriptIcon from "../assets/TypeScript.svg";
import GitIcon from "../assets/Git.svg";
import NextJsIcon from "../assets/Next.js.svg";
import GitHubIcon from "../assets/GitHub.svg";
import NodeJsIcon from "../assets/Node.js.svg";

export const userData = {
  name: "Rahul Kumar Mishra",
  location: "Bengaluru",
  role: "Senior Software Engineer",
  intro:
    "I build scalable React applications for enterprise teams, and the Java and Spring Boot APIs behind them.",
  resume: "/Resume_Portfolio.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/thecyberatom/",
    github: "https://github.com/TheCyberAtom",
    email: "rkm.rahulkmishra@gmail.com",
  },
  skillsData: {
    title: "Tech stack",
    desc: "Frontend is my home ground. I work across the backend too.",
    // `mono` icons are single-colour and follow the theme's text colour.
    groups: [
      {
        name: "Frontend",
        items: [
          { name: "React", image: ReactIcon },
          { name: "Next.js", image: NextJsIcon, mono: true },
          { name: "TypeScript", image: TypeScriptIcon },
          { name: "JavaScript", image: JavaScriptIcon },
          { name: "Tailwind CSS", image: TailwindIcon },
        ],
      },
      {
        name: "Backend",
        items: [
          { name: "Java", image: JavaIcon },
          { name: "Spring Boot", image: SpringBootIcon },
          { name: "Node.js", image: NodeJsIcon },
          { name: "Express", image: ExpressIcon, mono: true },
          { name: "MongoDB", image: MongoDBIcon },
        ],
      },
      {
        name: "Tools",
        items: [
          { name: "Git", image: GitIcon },
          { name: "GitHub", image: GitHubIcon, mono: true },
        ],
      },
    ],
  },
  experienceData: {
    title: "Experience",
    desc: "Where I've worked, what I did there, and where I studied.",
    exp: [
      {
        id: 1,
        title: "Software Developer",
        organisation: "Wissen Technology",
        year: "Feb 2025 – Present",
        points: [
          "Drive frontend architecture and design decisions for scalable React applications.",
          "Integrated enterprise-grade authentication and authorization.",
          "Introduced best practices for maintainable code and mentored junior developers.",
          "Built REST APIs in Java and Spring Boot.",
        ],
        image: WissenImg,
      },
      {
        id: 2,
        title: "React Developer",
        organisation: "Tata Consultancy Services",
        year: "Jul 2023 – Jan 2025",
        points: [
          "Strengthened security by integrating the Microsoft Authentication Library.",
          "Improved performance by developing reusable components.",
          "Mentored junior developers, reviewed code and kept projects on schedule.",
        ],
        image: TCSImg,
      },
      {
        id: 3,
        title: "Frontend Developer",
        organisation: "Tata Consultancy Services",
        year: "Jul 2021 – Jun 2023",
        points: [
          "Built an admin dashboard that streamlined data visualization and reduced turnaround time.",
          "Improved application performance and created user-friendly tools.",
          "Added real-time notifications that improved engagement.",
        ],
        image: TCSImg,
      },
    ],
    edu: [
      {
        id: 1,
        title: "Bachelor of Technology in Computer Science and Engineering",
        organisation: "SRM Institute of Science and Technology",
        year: "Jul 2017 – May 2021",
        image: SRMImg,
      },
    ],
  },
  projectsData: {
    title: "Projects",
    desc: "Things I've designed and built on my own time.",
    projects: [
      {
        id: 1,
        name: "TasteTroop",
        description:
          "A restaurant website where visitors explore the menu and order food.",
        techStack: [
          "React",
          "React Router",
          "JavaScript",
          "Node.js",
          "Express",
          "MongoDB",
        ],
        image: TasteTroopImg,
        imageSmall: TasteTroopImgSmall,
        github: "https://github.com/TheCyberAtom/TasteTroop",
        website: "https://tastetroop.onrender.com/",
      },
      {
        id: 2,
        name: "Portfolio V1",
        description: "The first version of this site, animated with GSAP.",
        techStack: ["React", "JavaScript", "CSS", "GSAP", "Netlify"],
        image: PortfolioImg,
        imageSmall: PortfolioImgSmall,
        github: "https://github.com/TheCyberAtom/My-PortFolio",
        website: "https://thecyberatom-v1.netlify.app/",
      },
    ],
  },
  contactData: {
    title: "Let's code your vision together",
    desc: "Send me a message here, or reach me directly.",
  },
};
