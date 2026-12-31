import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Product & Service Enquiry Platform",
    description: "A beautiful e-commerce like enquiry platform for products and services.",
    image: "/gama-pic.jpg",
    tags: ["HTML", "CSS", "JavaScript", "Firebase"],
    demoUrl: "https://gama-house.vercel.app/index.html",
    githubUrl: "https://github.com/Morganmuchira925/Gama_House",
  },
  {
    id: 2,
    title: "ConvoBuzz Chat App",
    description:
      "Full-stack MERN chat app with real-time messaging, stunning themes, JWT authentication, and a video call feature.",
    image: "/Convobuzz_App.png",
    tags: ["React", "TailwindCSS", "MongoDB", "Socket.io", "Cloudinary", "Stream"],
    demoUrl: "https://fullstack-chat-app-mwse.onrender.com",
    githubUrl: "https://github.com/Morganmuchira925/fullstack-chat-app",
  },
  {
    id: 3,
    title: "Digital Support Toolkit",
    description:
      "Get information on solving basic computer issues.",
    image: "/IT-Support.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://morganmuchira925.github.io/Digital-Support-Toolkit/",
    githubUrl: "https://github.com/Morganmuchira925/Digital-Support-Toolkit.git",
  },
  {
    id: 4,
    title: "Art Gallery Platform",
    description: "An online platform to showcase and sell artwork from various artists.",
    image: "/art-gallery.jpg",
    tags: ["React", "PostgreSQL", "Node.js", "Express", "TailwindCSS"],
    demoUrl: "https://artistry-canvas.vercel.app",
    githubUrl: "https://github.com/Morganmuchira925/Art-Gallery.git",
  },
  {
    id: 5,
    title: "SMS Scam Detector",
    description: "An online site that detects fraudsters using AI.",
    image: "/scam_radar.png",
    tags: ["React", "TailwindCSS", "Node.js", "Gemini API"],
    demoUrl: "https://scamradarke.netlify.app/",
    githubUrl: "https://github.com/ianmugedo26/MLH_hackathon.git",
  },
  {
    id: 6,
    title: "StreamBuzz Music",
    description: "A music streaming platform with a vast library of songs and personalized playlists.",
    image: "/StreamUp.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS", "Clerk"],
    demoUrl: "https://streambuzz.netlify.app",
    githubUrl: "https://github.com/Morganmuchira925/Spotify_Clone_React.git",
  },
  {
    id: 7,
    title: "Fedhajamii FinTech Solution",
    description: "A fintech solution that provides financial tracking & AI suggestions to small-scale farmers and brokers.",
    image: "/fedhajamii.jpg",
    tags: ["React", "Node.js", "Express", "Convex", "TailwindCSS", "Clerk"],
    demoUrl: "https://fedhajamii.netlify.app",
    githubUrl: "https://github.com/Morganmuchira925/Fedha_Hackathon-Frontend.git",
  },
  {
    id: 8,
    title: "Vero Voucher Verify",
    description: "A collaborative project utilizing Africa's Talking (AT) messages API to check counterfeit products with geolocation.",
    image: "/KEBS.png",
    tags: ["Next.js", "Node.js", "Express", "TailwindCSS", "Prisma", "AT API"],
    demoUrl: "https://kebs-web.christiantazma77.workers.dev/",
    githubUrl: "https://github.com/kebs123/atf.git",
  },
  {
    id: 9,
    title: "Fast Pass GMS",
    description: "A security-based application for estates to avoid uninvited intruders.",
    image: "/fastpass.png",
    tags: ["TypeScript", "Next.js", "TailwindCSS", "PostgreSQL"],
    demoUrl: "https://fast-pass-rose.vercel.app/",
    githubUrl: "https://github.com/Morganmuchira925/Fast-Pass.git",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col bg-card border border-border/60 rounded-xl overflow-hidden shadow-xs card-hover text-left"
            >
              <div className="h-48 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs font-medium border border-border/70 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-semibold mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-auto pt-4 border-t border-border/50 flex items-center gap-4">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
                  >
                    <ExternalLink size={16} />
                    Live
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source code of ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/Morganmuchira925"
          >
            Check My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};