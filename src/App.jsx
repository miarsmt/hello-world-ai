import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  Github,
  Globe2,
  Heart,
  Linkedin,
  Mail,
  Menu,
  MousePointer2,
  Palette,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const technologies = [
  { category: "Frontend", icon: Code2, items: ["HTML", "CSS", "JavaScript", "React.js"] },
  { category: "Backend", icon: Terminal, items: ["Node.js", "Express.js"] },
  { category: "Database", icon: Database, items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { category: "Tools", icon: Palette, items: ["Git & GitHub", "VS Code", "Figma", "Postman"] },
];

const journey = [
  {
    number: "01",
    title: "The Beginning",
    description: "It started with a little curiosity. Now I’m getting to know programming through HTML, CSS, and JavaScript.",
    status: "Where it all began",
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Learning to shape ideas into thoughtful, accessible, and responsive experiences for the web.",
    status: "Learning now",
  },
  {
    number: "03",
    title: "Backend Development",
    description: "Exploring the quieter magic behind the screen: servers, APIs, databases, and authentication.",
    status: "Up next",
  },
  {
    number: "04",
    title: "Fullstack Development",
    description: "Bringing every layer together to make useful, complete products from the ground up.",
    status: "The bigger picture",
  },
  {
    number: "05",
    title: "Global Opportunities",
    description: "Growing into the kind of developer ready to collaborate with a kind, curious team anywhere.",
    status: "The dream",
  },
];

const projects = [
  {
    number: "01",
    name: "Personal Portfolio",
    description: "A little corner of the internet to share my story, the things I’m learning, and where I hope to go.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    style: "portfolio-art",
    icon: Braces,
    type: "Personal website",
  },
  {
    number: "02",
    name: "A Softer To-do",
    description: "A cheerful little planner for getting thoughts out of my head and into a doable daily list.",
    stack: ["JavaScript", "CSS", "Local storage"],
    style: "todo-art",
    icon: Check,
    type: "Productivity app",
  },
  {
    number: "03",
    name: "Sunday Market",
    description: "A small e-commerce concept for independent makers, with a browseable collection and tidy product cards.",
    stack: ["React", "CSS", "JavaScript"],
    style: "shop-art",
    icon: Heart,
    type: "E-commerce concept",
  },
  {
    number: "04",
    name: "Little by Little",
    description: "A personal finance tracker concept to make everyday spending feel a little less overwhelming.",
    stack: ["JavaScript", "Charts", "CSS"],
    style: "finance-art",
    icon: Database,
    type: "Finance dashboard",
  },
];

const goals = [
  "Improve English communication",
  "Build real-world projects",
  "Understand Agile & Scrum",
  "Practice technical interviews",
  "Grow a thoughtful GitHub portfolio",
  "Prepare for remote opportunities",
];

const navLinks = [
  ["Story", "#about"],
  ["Journey", "#journey"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-label-line" />
      {children}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Mia Rusmiati, home">
          mia<span>.</span>
        </a>
        <div className="desktop-nav">
          {navLinks.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
          <a className="nav-hello" href="#contact">
            Say hello <ArrowUpRight size={14} />
          </a>
        </div>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>Say hello <ArrowUpRight size={15} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div
          className="availability-pill"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="availability-dot" />
          A curious mind, currently learning
        </motion.div>
        <motion.p className="hero-kicker" initial="hidden" animate="visible" variants={fadeUp}>
          A LITTLE INTRODUCTION
        </motion.p>
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.12 }}>
          Hi, I’m Mia.<br />
          <span>A future</span><br />
          fullstack developer<span className="hero-period">.</span>
        </motion.h1>
        <motion.p
          className="hero-description"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.22 }}
        >
          An aspiring developer from Indonesia, turning curiosity into code and dreams into digital experiences.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.32 }}
        >
          <a className="button-primary" href="#journey">
            Explore my journey <ArrowDownRight size={16} />
          </a>
          <a className="button-text" href="#projects">
            View my projects <ArrowRight size={16} />
          </a>
        </motion.div>
        <motion.div className="hero-note" initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.42 }}>
          <span className="hero-note-star">✳</span>
          <span>Currently learning, building,<br />and growing every day.</span>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.12 }}
      >
        <div className="hero-image-backdrop" />
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85"
          alt="A young woman working on her laptop in a bright home office"
        />
        <div className="image-caption">
          <span className="caption-spark">✳</span>
          <span>slowly, surely, <em>becoming.</em></span>
        </div>
        <div className="floating-code-card">
          <div className="code-card-top"><span /><span /><span /><small>my-next-chapter.js</small></div>
          <div className="code-snippet">
            <span className="code-purple">const</span> dream = <span className="code-green">"fullstack"</span>;<br />
            <span className="code-purple">while</span> (learning) {"{"}<br />
            &nbsp;&nbsp;buildSomething();<br />
            &nbsp;&nbsp;<span className="code-purple">keepGoing</span>();<br />
            {"}"}
          </div>
        </div>
        <div className="hero-orbit-note">
          <Sparkles size={15} />
          <span>Indonesia <i>↗</i> Everywhere</span>
        </div>
      </motion.div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to my story">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-wrap" id="about">
      <Reveal className="about-aside">
        <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
        <div className="about-aside-note">
          <span className="about-aside-asterisk">✳</span>
          <p>For the love of<br /><em>figuring things out.</em></p>
        </div>
        <div className="about-coordinates">
          <Globe2 size={15} />
          <span>Based in Indonesia<br /><small>Open to the whole wide world</small></span>
        </div>
      </Reveal>
      <Reveal className="about-copy" delay={0.12}>
        <h2>A little story<br />about <em>me.</em></h2>
        <p>
          Hi! I’m a woman with a big curiosity about technology and a dream to build a career in the global tech industry. My journey started with a simple question: <em>What if I could build something meaningful with code?</em>
        </p>
        <p>
          Now, I’m learning how to turn ideas into functional digital products, exploring frontend and backend development, and preparing myself for opportunities in the international tech industry.
        </p>
        <div className="about-signoff">
          <span>One line of code at a time,</span>
          <span className="signature">Mia x</span>
        </div>
      </Reveal>
    </section>
  );
}

function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="section-wrap">
        <Reveal className="journey-heading">
          <div>
            <SectionLabel number="02">THE JOURNEY SO FAR</SectionLabel>
            <h2>Growing into it,<br /><em>one step at a time.</em></h2>
          </div>
          <p>Not a straight line, and definitely not a race.<br />Just a little progress, every single day.</p>
        </Reveal>
        <div className="timeline">
          {journey.map((step, index) => (
            <Reveal className="timeline-item" key={step.number} delay={index * 0.06}>
              <span className="timeline-number">{step.number}</span>
              <div className={`timeline-marker ${index === 1 ? "is-active" : ""}`}>
                {index === 1 ? <span /> : null}
              </div>
              <div className="timeline-content">
                <div className="timeline-title-row">
                  <h3>{step.title}</h3>
                  <span className={index === 1 ? "timeline-status current" : "timeline-status"}>
                    {index === 1 && <span className="status-dot" />}
                    {step.status}
                  </span>
                </div>
                <p>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="stack-section section-wrap" id="stack">
      <Reveal className="stack-heading">
        <SectionLabel number="03">MY LITTLE TOOLKIT</SectionLabel>
        <div className="stack-intro">
          <h2>Curious about<br /><em>all the layers.</em></h2>
          <p>A work in progress, in the very best way.<br />Here’s what I’m exploring right now.</p>
        </div>
      </Reveal>
      <div className="stack-grid">
        {technologies.map(({ category, icon: Icon, items }, index) => (
          <Reveal className="stack-card" key={category} delay={index * 0.08}>
            <div className="stack-card-head">
              <span className="stack-icon"><Icon size={18} strokeWidth={1.7} /></span>
              <span className="stack-category">{category}</span>
              <span className="learning-badge">EXPLORING</span>
            </div>
            <div className="stack-chips">
              {items.map((item) => <span key={item}>{item}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="stack-footnote">
        <span className="footnote-star">✳</span>
        Everything here is a learning journey — not a claim of expertise.
      </Reveal>
    </section>
  );
}

function ProjectPreview({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;
  const Icon = project.icon;

  return (
    <motion.div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close project preview"><X size={19} /></button>
        <div className={`project-art modal-art ${project.style}`}>
          <div className="art-window">
            <div className="art-window-bar"><i /><i /><i /><span>{project.name.toLowerCase().replaceAll(" ", "-")}.app</span></div>
            <div className="art-window-content"><Icon size={26} strokeWidth={1.45} /><strong>{project.name}</strong><span>{project.type}</span></div>
          </div>
        </div>
        <span className="modal-eyebrow">A WORK IN PROGRESS</span>
        <h2 id="modal-title">{project.name}</h2>
        <p>{project.description}</p>
        <div className="project-tags modal-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="modal-note"><Sparkles size={15} /> This project is still taking shape — check back soon for a live preview.</div>
        <button className="button-primary modal-done" type="button" onClick={onClose}>Lovely, got it <Heart size={15} /></button>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section className="projects-section" id="projects">
      <div className="section-wrap">
        <Reveal className="projects-heading">
          <div>
            <SectionLabel number="04">A FEW THINGS I’VE MADE</SectionLabel>
            <h2>Little projects,<br /><em>big learning curves.</em></h2>
          </div>
          <p>Each one started with a “what if?”<br />These are some of my answers so far.</p>
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Reveal className="project-card" key={project.number} delay={(index % 2) * 0.1}>
                <button
                  type="button"
                  className={`project-art ${project.style}`}
                  onClick={() => setActiveProject(project)}
                  aria-label={`Preview ${project.name}`}
                >
                  <div className="art-window">
                    <div className="art-window-bar"><i /><i /><i /><span>made-with-curiosity</span></div>
                    <div className="art-window-content"><Icon size={27} strokeWidth={1.5} /><strong>{project.name}</strong><span>{project.type}</span></div>
                  </div>
                  <span className="art-open"><ArrowUpRight size={16} /></span>
                </button>
                <div className="project-info">
                  <div className="project-title-row">
                    <span className="project-number">{project.number}</span>
                    <h3>{project.name}</h3>
                    <button type="button" className="project-arrow" onClick={() => setActiveProject(project)} aria-label={`View ${project.name}`}>
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">
                    <button type="button" onClick={() => setActiveProject(project)}>View project <ArrowUpRight size={14} /></button>
                        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub repository <Github size={14} /></a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="project-endnote">
          <span>More ideas are already in my notes app.</span><span className="endnote-spark">✳</span>
        </Reveal>
      </div>
      <AnimatePresence>
        {activeProject && <ProjectPreview project={activeProject} onClose={() => setActiveProject(null)} />}
      </AnimatePresence>
    </section>
  );
}

function Dream() {
  return (
    <section className="dream-section" id="dream">
      <div className="section-wrap dream-layout">
        <Reveal className="dream-image-wrap">
          <div className="dream-image-frame">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
              alt="A calm, light-filled workspace with a view toward the city"
              loading="lazy"
            />
            <div className="dream-image-sticker"><Globe2 size={20} /><span>somewhere<br /><em>out there</em></span></div>
          </div>
          <div className="dream-image-caption"><span>✳</span> a desk, a good team, and a little bit of courage</div>
        </Reveal>
        <Reveal className="dream-copy" delay={0.12}>
          <SectionLabel number="05">A DREAM WITH A PASSPORT</SectionLabel>
          <h2>Dreaming<br />beyond <em>borders.</em></h2>
          <p>
            My dream is to work remotely with an international team, collaborate with people from different cultures, and contribute to meaningful products from anywhere in the world.
          </p>
          <p>
            I believe that consistency, curiosity, and continuous learning can open doors to opportunities beyond borders.
          </p>
          <div className="dream-goals-title"><span>THE LITTLE THINGS I’M WORKING TOWARDS</span><ArrowDownRight size={15} /></div>
          <ul className="dream-goals">
            {goals.map((goal) => <li key={goal}><span><Check size={12} /></span>{goal}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap">
        <Reveal className="contact-main">
          <SectionLabel number="06">THE BEST THINGS START WITH HELLO</SectionLabel>
          <h2>Let’s connect<br /><em>& see what grows.</em></h2>
          <p>I’m always open to learning, sharing ideas, and connecting with people in the tech community.</p>
          <a className="contact-email" href="mailto:hello@yourname.com">
            <span>hello@yourname.com</span><span className="email-circle"><ArrowUpRight size={19} /></span>
          </a>
        </Reveal>
        <Reveal className="contact-aside" delay={0.1}>
          <div className="contact-aside-top"><span className="contact-spark">✳</span><p>Good conversations<br />make good beginnings.</p></div>
          <span className="contact-follow-label">FIND ME AROUND THE INTERNET</span>
          <div className="social-links">
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
            <a href="mailto:hello@yourname.com"><Mail size={16} /> Email <ArrowUpRight size={13} /></a>
          </div>
          <div className="contact-small-note"><MousePointer2 size={14} /> My details are placeholders for now — but the hello is real.</div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="footer-wordmark" href="#home">mia<span>.</span></a>
          <p>Made with curiosity, coffee & <Heart size={13} fill="currentColor" /> in Indonesia.</p>
          <a href="#home" className="footer-backtop">Back to the top <ArrowUpRight size={14} /></a>
          <span className="footer-year">© {new Date().getFullYear()}</span>
        </div>
      </footer>
      <AnimatePresence>
        {showTop && (
          <motion.a
            className="back-to-top"
            href="#home"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <ArrowUpRight size={18} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Journey />
        <TechStack />
        <Projects />
        <Dream />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
