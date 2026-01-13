import { Award, CheckCircle, ExternalLink } from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const certifications = [
  {
    name: "AI/ML Engineering",
    issuer: "Microsoft",
    year: "2025",
    link: "https://coursera.org/verify/professional-cert/ESDGTC7PT4DG",
  },
  {
    name: "Backend Development",
    issuer: "Meta",
    year: "2025",
    link: "https://coursera.org/verify/professional-cert/P6QDXMIUDK4N",
  },
  {
    name: "Full Stack Web Development",
    issuer: "Microsoft",
    year: "2025",
    link: "https://coursera.org/verify/professional-cert/4CKXE8NU8KER",
  },
  {
    name: "Full Stack Web Development",
    issuer: "National IT Skills Exchange Program",
    year: "2024",
    link: "#",
  },
  {
    name: "Full Stack Web Development",
    issuer: "Meta",
    year: "2025",
    link: "https://coursera.org/verify/specialization/21N8R4FUNEUV",
  },
  {
    name: "IT Support Specialization",
    issuer: "Microsoft",
    year: "2025",
    link: "https://coursera.org/verify/professional-cert/QFW2VOY377UP",
  },
  {
    name: "IT Support Specialization",
    issuer: "Google",
    year: "2024",
    link: "https://coursera.org/verify/professional-cert/CEGCCHGUSWYM",
  },
  {
    name: "IT Support Specialization",
    issuer: "IBM",
    year: "2025",
    link: "https://coursera.org/verify/professional-cert/JX0F2IWN5NG7",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Certifications
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Professional certifications from leading technology companies and
            institutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <RevealOnScroll key={index} delay={index * 100}>
              <div className="group p-6 rounded-2xl bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 flex flex-col h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 flex-shrink-0">
                    <Award size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {cert.name}
                    </h3>
                    <p className="text-cyan-600 dark:text-cyan-400 font-medium text-sm flex items-center gap-2">
                      <CheckCircle size={16} />
                      {cert.issuer}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                      Issued: {cert.year}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-500/40 transition-all text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Verify Certificate
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
