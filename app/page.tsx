import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Github, Linkedin, Mail, Smartphone, MapPin, GraduationCap } from "lucide-react";

// --- Data Definitions ---
const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

const skills = [
  {
    category: "Programming & Core CS",
    items: ["Java", "Data Structures & Algorithms (DSA)"],
  },
  {
    category: "Data Analysis & Machine Learning",
    items: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    category: "Web Development",
    items: ["React.js", "Node.js", "Flask", "Next.js", "Tailwind CSS"],
  },
  {
    category: "AI & LLMs",
    items: ["Agentic AI", "Prompt Engineering", "LLM Integration", "Gemini API"],
  },
  {
    category: "Databases & Tools",
    items: ["SQL", "MongoDB", "Git", "Tableau", "Excel"],
  },
];

const experience = [
  {
    role: "Machine Learning Trainee",
    company: "Internshala Trainings",
    period: "Jun 2024 – Aug 2024",
    description:
      "Trained in core ML algorithms using Python and scikit-learn. Built and evaluated predictive models on real-world datasets, focusing on classification and regression tasks.",
  },
  {
    role: "Data Analytics Virtual Intern",
    company: "Deloitte Australia (Forage)",
    period: "Jun 2025",
    description:
      "Completed a forensic data analysis job simulation. Used Excel to classify large datasets and created high-impact, interactive dashboards using Tableau for data visualization.",
  },
];

const projects = [
  {
    name: "Humint Chatbot",
    description:
      "An intelligent, full-stack chatbot built with the MERN stack and Gemini API, enabling rich, context-aware conversations powered by advanced LLM integration.",
    tech: ["MERN Stack", "Gemini API", "LLMs", "REST APIs"],
    github: "https://github.com/karan0110k/HumanInt",
  },
  {
    name: "NewsEdge AI",
    description:
      "A Streamlit-based Agentic AI news application that fetches, summarizes, and delivers real-time, personalized news content using sophisticated LLM agents.",
    tech: ["Streamlit", "Agentic AI", "LLMs", "Python"],
    github: "https://github.com/karan0110k/News-Article-agent",
  },
  {
    name: "AI Interview Pro",
    description:
      "An Agentic AI interview assistant built on Flask that generates personalized, resume-based interview questions and evaluates responses to provide detailed feedback.",
    tech: ["Flask", "LLMs", "Python", "NLP"],
    github: "https://github.com/karan0110k/Ai-Interview-Pro",
  },
];

const achievements = [
  "Research Paper Publication in CRC Book Press on Privacy Preservation in Healthcare using ML.",
  "2nd Position in AI Create 3.0 for developing a custom prompt and training an AI image generation model.",
  "Finalist at International Conference on Quality Assurance in Higher Education.",
  "Selected among the Top 10 teams at Chitkara University for the SAP Hackathon for an innovative mouse pointer analysis approach.",
];

// --- Reusable Components ---

const SectionHeading = ({ children }: { children: ReactNode }) => (
  <h2 className="section-title">{children}</h2>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`glass-card p-6 md:p-7 animate-fade-in-up ${className}`}>{children}</div>
);

const SkillTag = ({ children }: { children: ReactNode }) => (
  <span className="skill-tag">{children}</span>
);

// --- Sections ---

const Navbar = () => (
  <header className="sticky top-0 z-40 navbar-blur">
    <div className="content-max-width flex items-center justify-between px-4 py-4 md:px-6">
      <Link href="#hero" className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-lg font-bold text-sky-400 border border-sky-400/30">
          KK
        </span>
        <div className="leading-tight">
          <p className="text-base font-semibold text-slate-100">Karan Kalra</p>
          <p className="text-xs text-slate-400">AI & Web Developer</p>
        </div>
      </Link>
      <nav className="hidden gap-7 text-sm md:flex" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="nav-item">
            {item.label}
          </a>
        ))}
      </nav>
      <Link href="#contact" className="btn-primary">
        Let&apos;s talk
      </Link>
    </div>
  </header>
);

const HeroSection = () => (
  <section id="hero" className="section-padding border-b border-slate-800/60">
    <div className="content-max-width flex flex-col items-center gap-12 px-4 md:flex-row md:px-6">
      {/* Left (Profile Summary) */}
      <div className="order-2 md:order-1 flex-1 space-y-7">
        {/* Small floated profile image so text wraps around */}
        <div className="profile-float-frame relative">
          <Image
            src="/profile.jpeg"
            alt="Karan Kalra"
            width={96}
            height={96}
            style={{ objectFit: 'cover' }}
            className="grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <p className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/80 px-4 py-1.5 text-xs text-slate-300 transition-all hover:border-sky-500/50">
          <span className="mr-2 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Open to <span className="font-semibold text-sky-300">Internships</span> & <span className="font-semibold text-sky-300">Projects</span>
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-snug">
          Hi, I&apos;m{" "}
          <span className="glow-text">
            Karan Kalra
          </span>
          .
        </h1>
        <p className="max-w-2xl text-base md:text-lg leading-relaxed text-slate-300">
          <span className="font-semibold text-sky-300">AI &amp; Web Developer</span> crafting intelligent, agentic experiences with LLMs. I&apos;m a Computer Science and Artificial Intelligence student with a strong foundation in Machine Learning, data analysis, and full-stack web development.
        </p>

        <div className="mt-4 flex flex-wrap gap-4">
          <Link
            href="https://github.com/karan0110k"
            target="_blank"
            className="btn-primary flex items-center gap-2"
          >
            <Github className="h-4 w-4" /> GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/karan-kalra-401699201"
            target="_blank"
            className="btn-secondary flex items-center gap-2"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </Link>
          <Link
            href="/Karan_Kalra_Resume.pdf"
            target="_blank"
            className="btn-outline flex items-center gap-2"
          >
            Download Resume
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-400">
          <span className="info-tag">
            <GraduationCap className="h-3 w-3 mr-1" /> B.Tech CSE (AI) @ Chitkara University • CGPA 9.32
          </span>
          <span className="info-tag">
            Agentic AI • LLM Apps • ML Models
          </span>
        </div>
      </div>

      {/* Right column removed to keep a compact hero with wrapped text */}
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="section-padding border-b border-slate-800/60">
    <div className="content-max-width">
      <SectionHeading>About Me</SectionHeading>
      <div className="grid gap-8 md:gap-10 lg:grid-cols-[2fr,1.2fr]">
        <div className="space-y-5 text-base text-slate-300">
          <p className="text-base md:text-lg leading-relaxed">
            I&apos;m a <strong className="text-sky-300 font-semibold">Computer Science and Artificial Intelligence</strong> student
            at Chitkara University (2023–2027) with an outstanding <strong className="text-sky-300 font-semibold">CGPA of 9.32</strong>. I enjoy
            combining AI, Machine Learning, and web development to build
            real, impactful products that solve tangible problems.
          </p>
          <p className="text-base md:text-lg leading-relaxed">
            My interests are sharply focused on <strong className="text-sky-300 font-semibold">ML model development</strong>, <strong className="text-sky-300 font-semibold">Agentic AI</strong>
            systems, and <strong className="text-sky-300 font-semibold">LLM-based applications</strong> that can automate workflows,
            analyze data, and generate insights. I enjoy working end-to-end:
            from data wrangling and model training to deployment and interface design.
          </p>
          <p className="font-medium text-sky-300">
            I&apos;ve successfully worked on complex projects including an intelligent chatbot, an AI-powered interview assistant, and a real-time news agent. I&apos;m always seeking opportunities to apply my technical skills in real-world settings, through research, collaborations, and competitive internships.
          </p>
        </div>
        <div className="space-y-5">
          <Card>
            <h3 className="card-title">Quick Info</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-sky-400" />
                <span>Ambala City, Haryana, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-sky-400" />
                <a href="mailto:karankalra428@gmail.com" className="hover:text-sky-300 transition">karankalra428@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Smartphone className="h-4 w-4 text-sky-400" />
                <span>+91-8307130350</span>
              </li>
            </ul>
          </Card>
          <Card>
            <h3 className="card-title">Academic Background</h3>
            <ul className="space-y-2 text-sm text-slate-300">
                <li><strong className="text-sky-300 font-semibold">B.Tech CSE (AI)</strong>, Chitkara University: <strong className="text-sky-300 font-semibold">CGPA 9.32</strong></li>
              <li>Class XII (2022, Tulsi Public School): 82.6%</li>
              <li>Class X (2020, St. Joseph School): 87.6%</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

const SkillsSection = () => (
  <section id="skills" className="section-padding border-b border-slate-800/60">
    <div className="content-max-width">
      <SectionHeading>Technical Stack</SectionHeading>
      <p className="section-subtitle">Core technologies and tools I use across AI, web, and data.</p>
      <div className="auto-grid">
        {skills.map((group) => (
          <Card key={group.category} className="h-full flex flex-col">
            <h3 className="card-title mb-3 border-b border-slate-700/50 pb-2">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <SkillTag key={item}>{item}</SkillTag>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ExperienceSection = () => (
  <section id="experience" className="section-padding border-b border-slate-800/60">
    <div className="content-max-width">
      <SectionHeading>Experience</SectionHeading>
      <p className="section-subtitle">Roles, responsibilities, and the impact I delivered.</p>
      <div className="space-y-6 max-w-4xl mx-auto">
        {experience.map((exp) => (
          <Card key={exp.role} className="relative timeline-card">
            <span className="timeline-dot" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow font-medium text-sky-300">
                  {exp.company}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-100">
                  {exp.role}
                </h3>
              </div>
              <span className="text-sm font-medium text-slate-400 flex-shrink-0">
                {exp.period}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {exp.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ProjectsSection = () => (
  <section id="projects" className="section-padding border-b border-slate-800/60">
    <div className="content-max-width">
      <SectionHeading>Featured Projects</SectionHeading>
      <p className="section-subtitle">Selected works showcasing agentic AI, full-stack, and data apps.</p>
      <div className="auto-grid">
        {projects.map((project) => (
          <Card key={project.name} className="flex flex-col h-full">
            <h3 className="card-title">{project.name}</h3>
            <p className="mt-2 flex-grow text-sm md:text-base leading-relaxed text-slate-300">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <SkillTag key={tech}>{tech}</SkillTag>
              ))}
            </div>
            <div className="mt-4">
              <Link
                href={project.github}
                target="_blank"
                className="text-sm font-medium text-sky-300 underline-offset-4 hover:underline flex items-center gap-1"
              >
                <Github className="h-4 w-4" /> View on GitHub
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const AchievementsSection = () => (
  <section id="achievements" className="section-padding border-b border-slate-800/60">
    <div className="content-max-width">
      <SectionHeading>Achievements & Recognition</SectionHeading>
      <p className="section-subtitle">Highlights from competitions, publications, and conferences.</p>
      <Card className="max-w-4xl mx-auto">
        <ul className="space-y-4 text-sm md:text-base text-slate-300">
          {achievements.map((item, idx) => (
            <li key={idx} className="flex gap-4">
              <span className="h-2 w-2 flex-shrink-0 rounded-full bg-sky-400 mt-2.5 shadow-md shadow-sky-400/50" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="section-padding">
    <div className="content-max-width">
      <SectionHeading>Get In Touch</SectionHeading>
      <p className="section-subtitle">Reach out for internships, projects, or research collaborations.</p>
      <div className="grid gap-8 md:gap-10 lg:grid-cols-[1.5fr,1fr] max-w-4xl mx-auto">
        <Card>
          <h3 className="card-title">Let&apos;s Connect and Collaborate</h3>
          <p className="mb-6 text-sm md:text-base leading-relaxed text-slate-300">
            I&apos;m actively seeking <span className="font-semibold text-sky-300">Internships</span> for the upcoming term, freelance projects, and research collaborations in AI/ML. Whether you have a challenging project or just want to discuss Agentic AI, feel free to reach out.
          </p>

          <div className="space-y-4 text-sm text-slate-200">
            <div className="contact-detail-group">
              <p className="eyebrow">Email Address</p>
              <a href="mailto:karankalra428@gmail.com" className="text-base text-sky-300 hover:underline flex items-center gap-2">
                <Mail className="h-4 w-4" /> karankalra428@gmail.com
              </a>
            </div>
            <div className="contact-detail-group">
              <p className="eyebrow">Phone Number</p>
              <p className="text-base text-slate-200 flex items-center gap-2">
                <Smartphone className="h-4 w-4" /> +91-8307130350
              </p>
            </div>
            <div className="contact-detail-group">
              <p className="eyebrow">Digital Presence</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <Link
                  href="https://github.com/karan0110k"
                  target="_blank"
                  className="social-link"
                >
                  <Github className="h-4 w-4" /> GitHub
                </Link>
                <Link
                  href="https://linkedin.com/in/karan-kalra-401699201"
                  target="_blank"
                  className="social-link"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="card-title">My Value Proposition</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><span className="text-sky-400 font-bold">✓</span> Strong academic foundation in AI & ML (CGPA 9.32).</li>
            <li><span className="text-sky-400 font-bold">✓</span> Hands-on experience with LLMs, Gemini API, and building Agentic AI systems.</li>
            <li><span className="text-sky-400 font-bold">✓</span> Full-stack competency: MERN, Flask/Node, and modern frontend (React/Next).</li>
            <li><span className="text-sky-400 font-bold">✓</span> Proven track record in hackathons, research publications, and technical competitions.</li>
            <li><span className="text-sky-400 font-bold">✓</span> Self-starter, quick learner, and highly adaptable to new technologies.</li>
          </ul>
        </Card>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <p>
      Developed with Next.js and Tailwind CSS. © {new Date().getFullYear()} Karan Kalra. All rights reserved.
    </p>
  </footer>
);

// --- Main Page Component ---
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}