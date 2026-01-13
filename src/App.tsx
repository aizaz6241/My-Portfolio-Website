import Navigation from "./components/Navigation";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeProvider } from "./context/ThemeContext";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Certifications from "./components/sections/Certifications";
import Languages from "./components/sections/Languages";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white transition-colors duration-300">
        <Navigation />
        <ThemeToggle />

        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Languages />
          <Contact />
        </main>

        <footer className="py-8 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
          <div className="container mx-auto px-6 text-center text-gray-500 dark:text-gray-400 text-sm">
            <p>Built with modern web technologies</p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
