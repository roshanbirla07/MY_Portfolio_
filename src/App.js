import React from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import {
  experience,
  notes,
  profile,
  projects,
  skillGroups,
  stats,
} from "./portfolioData";
import "./style.css";
import "./App.css";

const Nav = () => (
  <header className="site-nav">
    <a className="brand" href="#home" aria-label="Roshan Birla home">
      <span className="brand-mark">RB</span>
      <span>{profile.name}</span>
    </a>
    <nav className="nav-links" aria-label="Primary navigation">
      <a href="#projects">Projects</a>
      <a href="#experience">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#engineering">Engineering</a>
      <a href="#contact">Contact</a>
    </nav>
    <a className="nav-cta" href="#contact">Let’s talk</a>
  </header>
);

const Hero = () => (
  <section className="hero section-shell" id="home">
    <div className="hero-copy">
      <span className="eyebrow">{profile.role}</span>
      <h1>
        Building scalable systems that <span>solve real problems.</span>
      </h1>
      <p className="hero-summary">{profile.summary}</p>
      <div className="hero-tags" aria-label="Primary technologies">
        {["Node.js", "TypeScript", "Kafka", "PostgreSQL", "AWS", "Redis"].map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="hero-actions">
        <a className="button primary" href="#projects">View projects <FiArrowUpRight /></a>
        <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
        <a className="button secondary" href="#contact"><FiMail /> Contact</a>
      </div>
    </div>

    <aside className="profile-card" aria-label="Profile summary">
      <div className="avatar-ring">
        <img src="https://avatars.githubusercontent.com/u/129684288?v=4" alt="Roshan Birla" />
      </div>
      <h2>{profile.name}</h2>
      <p>{profile.role}</p>
      <div className="profile-meta"><FiMapPin /> {profile.location}</div>
      <div className="social-row">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
        <a href="#contact" aria-label="LinkedIn"><FiLinkedin /></a>
        <a href={profile.email} aria-label="Email"><FiMail /></a>
      </div>
    </aside>
  </section>
);

const Stats = () => (
  <section className="stats section-shell" aria-label="Problem solving statistics">
    {stats.map((stat) => (
      <div className="stat" key={stat.label}>
        <strong>{stat.value}</strong>
        <span>{stat.label}</span>
      </div>
    ))}
  </section>
);

const SectionHeading = ({ kicker, title, copy }) => (
  <div className="section-heading">
    <span>{kicker}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>
);

const ProjectVisual = ({ type }) => {
  if (type === "ledger") {
    return (
      <div className="system-visual ledger-visual" aria-hidden="true">
        <div>Client</div><i>↓</i><div>API</div>
        <div className="node-row"><span>Postgres</span><span>Redis</span><span>Payment</span></div>
        <i>↓</i><div>Ledger → Payout</div>
      </div>
    );
  }

  return (
    <div className="system-visual route-visual" aria-hidden="true">
      {Array.from({ length: 30 }).map((_, index) => (
        <span className={[1, 7, 8, 14, 15, 21, 22, 23, 29].includes(index) ? "path" : ""} key={index} />
      ))}
      <b className="route-start">S</b><b className="route-goal">G</b>
    </div>
  );
};

const Projects = () => (
  <section className="content-section section-shell" id="projects">
    <SectionHeading kicker="Featured work" title="Projects with engineering depth" copy="A small set of projects that demonstrate system design, backend thinking and algorithms." />
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.name}>
          <div className="project-copy">
            <span className="project-number">{project.number}</span>
            <h3>{project.name}</h3>
            <h4>{project.subtitle}</h4>
            <p>{project.description}</p>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <a href={project.github} target="_blank" rel="noreferrer">View repository <FiArrowUpRight /></a>
          </div>
          <ProjectVisual type={project.accent} />
        </article>
      ))}
    </div>
  </section>
);

const Experience = () => (
  <section className="content-section section-shell" id="experience">
    <SectionHeading kicker="Experience" title="Building and testing production systems" />
    <div className="experience-grid">
      {experience.map((item) => (
        <article className="experience-card" key={item.company}>
          <div className="experience-top">
            <div><h3>{item.company}</h3><p>{item.role}</p></div>
            <span>{item.period}</span>
          </div>
          <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ))}
    </div>
  </section>
);

const Skills = () => (
  <section className="content-section section-shell" id="skills">
    <SectionHeading kicker="Technical toolkit" title="Tools I use to ship software" />
    <div className="skills-grid">
      {skillGroups.map((group) => (
        <article className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
        </article>
      ))}
    </div>
  </section>
);

const Engineering = () => (
  <section className="content-section section-shell" id="engineering">
    <SectionHeading kicker="Engineering notes" title="The decisions behind the code" copy="Topics I can discuss deeply in system design and backend interviews." />
    <div className="notes-grid">
      {notes.map((note, index) => (
        <article className="note-card" key={note.title}>
          <span>0{index + 1}</span>
          <h3>{note.title}</h3>
          <p>{note.copy}</p>
        </article>
      ))}
    </div>
  </section>
);

const Contact = () => (
  <section className="contact section-shell" id="contact">
    <div>
      <span className="eyebrow">Open to engineering opportunities</span>
      <h2>Let’s build something useful.</h2>
      <p>Backend systems, distributed workflows, product engineering or an interesting technical problem.</p>
    </div>
    <div className="contact-actions">
      <a className="button primary" href={profile.email}><FiMail /> Email me</a>
      <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
    </div>
  </section>
);

function App() {
  return (
    <div className="portfolio-app">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Experience />
        <Skills />
        <Engineering />
        <Contact />
      </main>
      <footer className="footer section-shell">
        <span>© {new Date().getFullYear()} Roshan Birla</span>
        <span>Built to show the engineering, not just the stack.</span>
      </footer>
    </div>
  );
}

export default App;
