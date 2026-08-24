import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import ProjectCaseStudy from "./components/ProjectCaseStudy";
import portfolio from "./data/portfolio";
import "./style.css";
import "./App.css";

const {
  profile,
  heroTags,
  stats,
  sections,
  projects,
  experience,
  skillGroups,
  principles,
  notes,
  contact,
  footer,
} = portfolio;

const Nav = () => (
  <header className="site-nav">
    <Link className="brand" to="/" aria-label={`${profile.name} home`}>
      <span className="brand-mark">RB</span><span>{profile.name}</span>
    </Link>
    <nav className="nav-links" aria-label="Primary navigation">
      <a href="/#projects">Projects</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a><a href="/#about">About</a><a href="/#engineering">Engineering</a>
    </nav>
    <a className="nav-cta" href={profile.email}>Let’s talk</a>
  </header>
);

const Hero = () => (
  <section className="hero section-shell" id="home">
    <div className="hero-copy">
      <span className="eyebrow">{profile.role}</span>
      <h1>{profile.headlinePrefix} <span>{profile.headlineHighlight}</span></h1>
      <p className="hero-summary">{profile.summary}</p>
      <div className="hero-tags">{heroTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="hero-actions">
        <a className="button primary" href="#projects">View projects <FiArrowUpRight /></a>
        <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
        <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
      </div>
    </div>
    <aside className="profile-card">
      <div className="avatar-ring"><img src={profile.avatar} alt={profile.name} /></div>
      <h2>{profile.name}</h2><p>{profile.role}</p>
      <div className="profile-meta"><FiMapPin /> {profile.location}</div>
      <div className="profile-education">{profile.education}</div>
      <div className="social-row">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
        <a href={profile.email} aria-label="Email"><FiMail /></a>
      </div>
    </aside>
  </section>
);

const Stats = () => <section className="stats section-shell">{stats.map((stat) => <a className="stat" href={stat.href} target="_blank" rel="noreferrer" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></a>)}</section>;
const SectionHeading = ({ kicker, title, copy }) => <div className="section-heading"><span>{kicker}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;

const ProjectVisual = ({ type }) => type === "ledger" ? (
  <div className="system-visual ledger-visual" aria-hidden="true"><div>Client</div><i>↓</i><div>API</div><div className="node-row"><span>Postgres</span><span>Ledger</span><span>Razorpay</span></div><i>↓</i><div>Access → Payout</div></div>
) : type === "route" ? (
  <div className="system-visual route-visual" aria-hidden="true">{Array.from({ length: 30 }).map((_, index) => <span className={[1,7,8,14,15,21,22,23,29].includes(index) ? "path" : ""} key={index} />)}<b className="route-start">S</b><b className="route-goal">G</b></div>
) : <div className="system-visual community-visual" aria-hidden="true"><div>Users</div><span>Questions</span><span>Answers</span><span>Tags</span><div>Moderation</div></div>;

const Projects = () => (
  <section className="content-section section-shell" id="projects">
    <SectionHeading {...sections.projects} />
    <div className="project-grid">
      {projects.map((project) => <article className="project-card" key={project.name}><div className="project-copy"><div className="project-meta-row"><span className="project-number">{project.number}</span><span>{project.status}</span></div><h3>{project.name}</h3><h4>{project.subtitle}</h4><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><Link to={`/projects/${project.slug}`}>Read case study <FiArrowUpRight /></Link><a href={project.github} target="_blank" rel="noreferrer">GitHub <FiGithub /></a></div></div><ProjectVisual type={project.accent} /></article>)}
    </div>
  </section>
);

const Experience = () => (
  <section className="content-section section-shell" id="experience">
    <SectionHeading {...sections.experience} />
    <div className="experience-grid">{experience.map((item) => <article className="experience-card" key={item.company}><div className="experience-top"><div><h3>{item.company}</h3><p>{item.role}</p></div><span>{item.period}</span></div><p className="experience-summary">{item.summary}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul><div className="tag-list experience-tags">{item.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
  </section>
);

const Skills = () => <section className="content-section section-shell" id="skills"><SectionHeading {...sections.skills} /><div className="skills-grid">{skillGroups.map((group) => <article className="skill-group" key={group.title}><h3>{group.title}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></section>;

const About = () => (
  <section className="content-section section-shell about-section" id="about">
    <div><SectionHeading kicker={sections.about.kicker} title={sections.about.title} />{sections.about.paragraphs.map((paragraph) => <p className="about-copy" key={paragraph}>{paragraph}</p>)}</div>
    <div className="principles-grid">{principles.map((item, i) => <article key={item.title}><span>0{i+1}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
  </section>
);

const Engineering = () => <section className="content-section section-shell" id="engineering"><SectionHeading {...sections.engineering} /><div className="notes-grid">{notes.map((note, index) => <article className="note-card" key={note.title}><span>0{index+1}</span><h3>{note.title}</h3><p>{note.copy}</p><small>{note.detail}</small></article>)}</div></section>;

const Contact = () => <section className="contact section-shell" id="contact"><div><span className="eyebrow">{contact.eyebrow}</span><h2>{contact.title}</h2><p>{contact.copy}</p></div><div className="contact-actions"><a className="button primary" href={profile.email}><FiMail /> Email me</a><a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a><a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a></div></section>;

const Home = () => <main><Hero /><Stats /><Projects /><Experience /><Skills /><About /><Engineering /><Contact /></main>;

function App() {
  return <BrowserRouter><div className="portfolio-app"><Nav /><Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectCaseStudy />} /></Routes><footer className="footer section-shell"><span>© {new Date().getFullYear()} {profile.name}</span><span>{footer.copy}</span></footer></div></BrowserRouter>;
}

export default App;
