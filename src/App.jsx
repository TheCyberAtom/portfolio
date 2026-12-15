import { LazyMotion, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Skills from "./components/Skills/Skills";
import ExpEdu from "./components/Experience/ExpEdu";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";

const loadMotion = () => import("./motionFeatures").then((mod) => mod.default);

const App = () => (
  <LazyMotion features={loadMotion} strict>
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Home />
        <Skills />
        <ExpEdu />
        <Projects />
        <Contact />
      </main>
    </MotionConfig>
  </LazyMotion>
);

export default App;
