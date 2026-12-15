import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Skills from "./components/Skills/Skills";
import ExpEdu from "./components/Experience/ExpEdu";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";

const App = () => (
  <>
    <Navbar />
    <main>
      <Home />
      <Skills />
      <ExpEdu />
      <Projects />
      <Contact />
    </main>
  </>
);

export default App;
