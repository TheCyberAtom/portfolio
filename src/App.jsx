import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import ExpEdu from "./components/Experience/ExpEdu";
import Customise from "./customise/Customise";
import "./App.css";

const App = () => {
  return (
    <div className="app" id="app">
      <Customise />
      <Navbar />
      <main>
        <Home />
        <Skills />
        <ExpEdu />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default App;
