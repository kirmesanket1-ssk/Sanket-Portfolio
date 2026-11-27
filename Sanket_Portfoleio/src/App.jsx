import useTheme from "./hooks/useTheme.js";
import useReveal from "./hooks/useReveal.js";
import useActiveSection from "./hooks/useActiveSection.js";
import useProgress from "./hooks/useProgress.js";

import ProgressBar from "./components/ProgressBar/ProgressBar.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import About from "./components/About/About.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Experience from "./components/Experience/Experience.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Education from "./components/Education/Education.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";

export default function App() {
  const [theme, toggle] = useTheme();
  const active = useActiveSection();
  const progress = useProgress();
  useReveal();
  return (
    <>
      <ProgressBar value={progress} />
      <Navbar theme={theme} toggle={toggle} active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
