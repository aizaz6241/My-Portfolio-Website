import { ExternalLink, Github } from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const projects = [
  {
    name: "Airbnb Clone",
    description:
      "Full-stack vacation rental platform with property listings, booking system, user authentication, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    live: "https://wanderlust-1-1xj0.onrender.com/listings",
    github: "https://github.com/aizaz6241/Wanderlust.git",
  },
  {
    name: "Zoom Clone",
    description:
      "Real-time video conferencing application with screen sharing, chat functionality, and meeting room management.",
    tech: ["React", "WebRTC", "Socket.io", "Node.js"],
    live: "#",
    github: "#",
  },
  {
    name: "GitHub Clone",
    description:
      "Version control platform replica featuring repositories, pull requests, issue tracking, and collaborative coding tools.",
    tech: ["React", "Node.js", "PostgreSQL", "Git API"],
    live: "#",
    github: "#",
  },
  {
    name: "LinkedIn Clone",
    description:
      "Professional networking platform with user profiles, connections, job postings, and real-time messaging.",
    tech: ["React", "Firebase", "Redux", "Material-UI"],
    live: "#",
    github: "#",
  },
  {
    name: "ChatGPT Clone",
    description:
      "AI-powered conversational interface with natural language processing, conversation history, and context awareness.",
    tech: ["React", "OpenAI API", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    name: "Zerodha Clone",
    description:
      "Stock trading platform with real-time market data, portfolio management, and trading simulation features.",
    tech: ["React", "Chart.js", "Node.js", "MySQL"],
    live: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of full-stack applications demonstrating modern web
            development capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <RevealOnScroll key={project.name} delay={index * 100}>
              <div className="group relative p-6 rounded-2xl bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 h-full">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-md bg-cyan-100 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-500/40 transition-all text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Live
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 transition-all text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
