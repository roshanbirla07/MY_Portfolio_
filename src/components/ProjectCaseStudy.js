import React from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../portfolioData";
import "../portfolioEnhancements.css";

const ProjectCaseStudy = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <main className="case-study-page section-shell"><Link className="back-link" to="/"><FiArrowLeft /> Back home</Link><h1>Project not found.</h1></main>;
  }

  const { caseStudy } = project;
  return (
    <main className="case-study-page">
      <section className="case-hero section-shell">
        <Link className="back-link" to="/#projects"><FiArrowLeft /> All projects</Link>
        <div className="case-hero-grid">
          <div><span className="eyebrow">{project.status} · Case study</span><h1>{project.name}</h1><p className="case-subtitle">{project.subtitle}</p><p className="case-intro">{project.description}</p><div className="tag-list case-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="button primary" href={project.github} target="_blank" rel="noreferrer"><FiGithub /> View repository <FiArrowUpRight /></a></div>
          <div className={`case-visual ${project.accent}`} aria-hidden="true"><span className="case-number">{project.number}</span><strong>{project.name}</strong><p>{project.accent === "ledger" ? "Order → Payment → Ledger → Access → Payout" : project.accent === "route" ? "Graph → API → C++ Engine → Events → Playback" : "User → API → Content → Moderation"}</p></div>
        </div>
      </section>
      <section className="case-section section-shell case-two-col"><article><span className="case-kicker">Problem</span><h2>What needed to be solved</h2><p>{caseStudy.problem}</p></article><article><span className="case-kicker">Approach</span><h2>How I approached it</h2><p>{caseStudy.solution}</p></article></section>
      <section className="case-section section-shell"><span className="case-kicker">Architecture</span><h2>System boundaries</h2><div className="architecture-list">{caseStudy.architecture.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p></div>)}</div></section>
      <section className="case-section section-shell"><span className="case-kicker">Engineering highlights</span><h2>What the project demonstrates</h2><div className="highlight-grid">{caseStudy.highlights.map((item) => <div key={item}>{item}</div>)}</div></section>
      <section className="case-section section-shell"><span className="case-kicker">Trade-offs</span><h2>Decisions behind the implementation</h2><div className="decision-grid">{caseStudy.decisions.map((decision) => <article key={decision.title}><h3>{decision.title}</h3><p>{decision.copy}</p></article>)}</div></section>
      <section className="case-section section-shell next-section"><span className="case-kicker">Next</span><h2>Where I would take it further</h2><ul>{caseStudy.next.map((item) => <li key={item}>{item}</li>)}</ul><Link className="button secondary" to="/#projects"><FiArrowLeft /> Back to portfolio</Link></section>
    </main>
  );
};

export default ProjectCaseStudy;
