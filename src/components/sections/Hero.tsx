import { ArrowRight, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import RevealOnScroll from "../RevealOnScroll";

const roles = ["Software Engineer", "Web Developer", "IT Support Specialist"];

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedText !== currentRole) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 80);
    } else if (isDeleting && displayedText !== "") {
      timeout = setTimeout(() => {
        setDisplayedText(displayedText.slice(0, -1));
      }, 40);
    } else if (displayedText === currentRole && !isDeleting) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (displayedText === "" && isDeleting) {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, currentRoleIndex, isDeleting]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <RevealOnScroll>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block mt-5 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
                Available for Opportunities
              </div>

              <div>
                <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 font-light mb-2">
                  Hi, I'm
                </p>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
                  Muhammad Aizaz Khan
                </h1>
                <div className="flex items-center gap-3">
                  <div className="text-3xl md:text-4xl font-semibold">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                      {displayedText}
                    </span>
                    <span className="animate-pulse text-cyan-400">|</span>
                  </div>
                </div>
              </div>

              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-light">
                Building reliable systems, scalable applications, and
                user-focused digital solutions
              </p>

              <p className="text-lg text-gray-700 dark:text-gray-500 leading-relaxed">
                Versatile technology professional with expertise spanning IT
                infrastructure support, full-stack web development, and software
                engineering. Passionate about solving complex technical
                challenges, optimizing system performance, and delivering
                exceptional user experiences through clean, maintainable code.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-white font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  View Projects
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-4 bg-gray-100 dark:bg-white/5 backdrop-blur-sm rounded-full text-gray-900 dark:text-white font-medium hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-300 dark:border-gray-700 hover:border-cyan-500/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail size={20} />
                  Contact Me
                </button>
              </div>
            </div>

            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-80 h-80 rounded-3xl overflow-hidden border-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
                <img
                  src="https://i.postimg.cc/bww8Hc9J/aizazkhan-removebg-preview.png"
                  alt="Muhammad Aizaz Khan"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
