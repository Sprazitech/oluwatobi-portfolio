"use client";

import { useState } from "react";
import {
  ArrowUpRight, Menu, X, Cloud, Code2, Workflow, Database,
  ShieldCheck, Layers, Download, Server, Bot
} from "lucide-react";

const skills = [
  { title: "AI & Application Development", icon: Bot, items: ["LLM integration", "RAG concepts", "FastAPI", "REST APIs", "Python"] },
  { title: "Frontend", icon: Code2, items: ["React", "TypeScript"] },
  { title: "Cloud & DevOps", icon: Cloud, items: ["AWS", "Terraform", "Docker", "Kubernetes", "Helm", "CI/CD", "GitHub Actions", "CloudFormation"] },
  { title: "Infrastructure & Operations", icon: ShieldCheck, items: ["Linux", "Nginx", "CloudWatch", "ECS", "EKS", "EC2", "S3", "RDS", "DynamoDB", "IAM", "VPC", "Lambda"] },
  { title: "Automation & Developer Tools", icon: Workflow, items: ["Bash", "Git", "SonarQube", "SSH", "SCP", "Secrets Manager", "S3 Remote State"] },
];

const projects = [
  { number: "01", name: "AsoTrak", type: "SaaS · Fashion business tool", summary: "A smart fashion tool for fashion businesses in Nigeria, helping designers and tailors organise important business operations.", details: ["Customer measurements and records", "Order and payment tracking", "Staff tasks and coordination", "Fabric and inventory management"], stack: ["SaaS", "Fashion technology", "Business workflows"], contribution: "Product and engineering work on a platform focused on simplifying fashion-business operations.", status: "Website", icon: Layers, link: "https://www.asotrak.com", linkLabel: "Visit AsoTrak" },
  { number: "02", name: "Mini Background Job Queue", type: "Backend · APIs · DevOps team project", summary: "A lightweight background job queue system built with Python, FastAPI, and Supabase.", details: ["Submit jobs through a REST API", "Persist jobs and execution state", "Process jobs asynchronously", "Track job status and handle retries"], stack: ["Python", "FastAPI", "REST APIs", "Supabase"], contribution: "DevOps focus: Git workflow, CI/CD, configuration and secrets, deployment, health checks and operational practices.", status: "Project", icon: Server, link: "https://vercel.com/scholar-quest2/mini-background-job-queue", linkLabel: "View Vercel project" },
  { number: "03", name: "RAG API", type: "AI Engineer · RAG project", summary: "A project focused on understanding and implementing retrieval-augmented generation workflows for AI-powered applications.", details: ["Explore retrieval-augmented generation concepts", "Connect relevant context to language model workflows", "Build practical understanding of LLM integration"], stack: ["Python", "FastAPI", "RAG", "LLM integration"], contribution: "Developing practical AI engineering skills through hands-on work with retrieval and language model application patterns.", status: "Project", icon: Bot, link: "https://nextwork.ai/amused_rose_heroic_tuke/docs/99ec4595-3d7b-5584-a799-aafb9c373bbb", linkLabel: "View project reference" }
];

const experiences = [
  { role: "DevOps Engineer", company: "Mentorship for Acceleration · Nigeria", period: "Jan 2024 – May 2026", points: ["Designed and implemented scalable AWS infrastructure, reducing deployment time by 40%.", "Automated provisioning and CI/CD with Terraform, GitHub Actions, and Bash, reducing setup time by 20% and minimizing manual error.", "Configured an Nginx reverse proxy and load balancer for backend APIs.", "Documented infrastructure workflows and collaborated with development teams to improve reliability."] },
  { role: "Cloud Engineer (Intern)", company: "ALX Africa · Nigeria", period: "Oct 2023 – Dec 2024", points: ["Contributed to scalable AWS infrastructure that reduced deployment time by 40%.", "Automated deployments and provisioning with Terraform and Python, reducing setup time by 30%.", "Optimized ECS clusters and Docker applications for availability and performance.", "Managed RDS and DynamoDB databases, backups, and disaster recovery practices."] },
];

const certifications = [
  { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03 · 2024", year: "AWS", note: "Credential verification", link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/71837f4c54a6473c95a72d5cea599119" },
  { name: "AWS Certified Cloud Practitioner", code: "CLF-C01 · 2024", year: "AWS", note: "Credential verification", link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/c636c702a11d43c1b91942ffdc2bb87e" },
];

const nav = ["About", "Experience", "Projects", "Skills", "Certifications", "Philosophy"];

const tickerSkills = Array.from(new Set(skills.flatMap(({ items }) => items)));
const principles = [
  { title: "Build for reliability", text: "Understand system dependencies and failure paths early so infrastructure stays dependable under pressure." },
  { title: "Automate with clarity", text: "Use infrastructure as code and repeatable delivery workflows to make changes easier to review and operate." },
  { title: "Operate thoughtfully", text: "Keep security, cost, monitoring, and clear documentation in everyday engineering decisions." },
  { title: "Keep learning", text: "Grow through hands-on cloud, backend, and AI work while building solutions around practical needs." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="topbar wrap">
        <a className="brand" href="#home" aria-label="Oluwatobi Solarin home">Oluwatobi Solarin<em>.</em></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15} className="arrow" /></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status" /> AI ENGINEER · CLOUD · DEVOPS</div>
          <h1>Cloud systems<br />that scale<span>.</span><br />Built with purpose.</h1>
          <p className="lede"><strong>Oluwatobi Solarin</strong> is an AI Engineer and Cloud/DevOps professional building practical AI-powered applications and reliable AWS infrastructure.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View my projects <ArrowUpRight size={16} className="arrow" /></a>
            <a className="button secondary" href="#contact">Work with me</a>
            <a className="button secondary cv-button" href="/Oluwatobi-Solarin-CV.pdf" target="_blank" rel="noreferrer"><Download size={15} /> Download CV</a>
          </div>
          <div className="hero-foot"><span><i className="status" /> AI ENGINEER · CLOUD &amp; DEVOPS</span><span>BASED IN NIGERIA</span></div>
        </div>
        <div className="hero-art">
          <div className="orbit one" /><div className="orbit two" />
          <img className="hero-portrait" src="/profile.jpg" alt="Portrait of Oluwatobi Solarin" fetchPriority="high" />
          <div className="portrait-shade" />
          <div className="portrait-label">AI ENGINEER · NIGERIA</div>
        </div>
      </section>

      <div className="ticker" aria-label="All skills"><div className="ticker-track">{[0, 1].map(copy => <div className="ticker-set" key={copy} aria-hidden={copy === 1}>{tickerSkills.map((item, i) => <span key={item}>{i > 0 && <b>·</b>}{item}</span>)}</div>)}</div></div>

      <section className="section wrap" id="about">
        <div className="kicker">01 / ABOUT</div>
        <div className="about-grid">
          <h2>Technology should work <span>quietly, reliably, and at scale.</span></h2>
          <div className="about-text">
            <p>I’m an AI Engineer with three years of hands-on experience building and supporting cloud infrastructure, automating deployments, and developing backend-focused solutions. My toolkit includes LLM integration, RAG workflows, FastAPI, and REST APIs.</p>
            <p>My approach combines practical troubleshooting with a builder’s mindset: understand the problem, make the systems clearer, and create dependable AI-powered and cloud-native solutions.</p>
            <p>I bring strong communication, collaboration, logical thinking, problem-solving, attention to detail, adaptability, ownership, and a continuous-learning mindset. I hold a B.Sc. in Microbiology from the University of Ilorin (2011–2012).</p>
            <a className="text-link" href="/Oluwatobi-Solarin-CV.pdf" target="_blank" rel="noreferrer">View my CV <ArrowUpRight size={14} className="arrow" /></a>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills"><div className="wrap">
        <div className="kicker">02 / SKILLS</div>
        <div className="section-heading"><h2>Tools I work with<span className="arrow">.</span></h2><p>AI engineering, frontend development, cloud infrastructure, DevOps, and operations.</p></div>
        <div className="skill-grid">{skills.map(({ title, items }, i) => <article className="skill-card" key={title}><div className="skill-number">{String(i + 1).padStart(2, "0")} / TOOLKIT</div><h3>{title}</h3><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
      </div></section>

      <section className="section wrap" id="experience">
        <div className="kicker">03 / EXPERIENCE</div>
        <div className="section-heading"><h2>Putting ideas<br />into practice<span className="arrow">.</span></h2><p>Experience delivering AWS infrastructure, automating deployments, and supporting reliable cloud applications.</p></div>
        <div className="timeline">{experiences.map(job => <article className="timeline-item" key={job.role}><div className="timeline-marker">{job.period}</div><div className="timeline-main"><div className="timeline-top"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div></div><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div></article>)}</div>
      </section>

      <section className="section wrap" id="certifications">
        <div className="kicker">04 / CERTIFICATIONS</div>
        <div className="section-heading"><h2>Credentials<span className="arrow">.</span></h2><p>AWS certifications earned in 2024, validating cloud fundamentals and architecture knowledge.</p></div>
        <div className="cert-grid">{certifications.map(cert => <article className="cert-card" key={cert.code}><div className="cert-top"><ShieldCheck size={22} /><span>{cert.code}</span></div><h3>{cert.name}</h3><p>{cert.note}</p><a href={cert.link} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={14} className="arrow" /></a></article>)}</div>
      </section>

      <section className="section projects-section" id="projects"><div className="wrap">
        <div className="kicker">05 / SELECTED WORK</div>
        <div className="section-heading"><h2>Things I’ve built<span className="arrow">.</span></h2><p>Product thinking, cloud engineering, and applied AI learning.</p></div>
        <div className="project-grid">{projects.map(project => { const Icon = project.icon; const confirmedContribution = !project.contribution.startsWith("Project involvement."); return <article className="project-card" key={project.name}>
          <div className="project-card-main">
            <div className="project-top"><span>{project.number} / {project.status.toUpperCase()}</span><Icon size={22} className="project-symbol" /></div>
            <div className="project-type">{project.type}</div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <ul className="project-details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            {confirmedContribution && <p className="project-contribution"><strong>Contribution</strong> {project.contribution}</p>}
          </div>
          <div className="project-footer"><div className="tag-list">{project.stack.map(tech => <span className="tag" key={tech}>{tech}</span>)}</div>{project.link && <a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowUpRight size={14} className="arrow" /></a>}</div>
        </article>})}</div>
      </div></section>

      <section className="section wrap" id="philosophy">
        <div className="kicker">06 / PHILOSOPHY</div>
        <div className="section-heading"><h2>Engineering philosophy<span className="arrow">.</span></h2><p>How I approach infrastructure, systems, and the people who rely on them.</p></div>
        <div className="philosophy">{principles.map((principle, i) => <article className="principle" key={principle.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{principle.title}</h3><p>{principle.text}</p></article>)}</div>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner">
        <div className="kicker">LET’S CONNECT</div>
        <h2>Have a challenge<br />worth solving<span className="arrow">?</span></h2>
        <p>I’m interested in AI Engineer, cloud engineering, and DevOps opportunities, and collaborations that make technology more useful. Let’s talk about what you’re building.</p>
        <a className="button dark-button" href="mailto:solatobi001@gmail.com">Start a conversation <ArrowUpRight size={16} className="arrow" /></a>
        <div className="contact-links"><a href="mailto:solatobi001@gmail.com">solatobi001@gmail.com</a><a href="https://www.linkedin.com/in/oluwatobi-solarin-659a1b10a/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="https://github.com/Sprazitech" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><span>Nigeria · {new Date().getFullYear()}</span></div>
      </div></section>
      <footer className="footer wrap"><a className="brand" href="#home">Oluwatobi Solarin<em>.</em></a><span>AI Engineer · Cloud · DevOps</span><a href="/Oluwatobi-Solarin-CV.pdf" target="_blank" rel="noreferrer">Download CV <ArrowUpRight size={13} /></a></footer>
    </main>
  );
}
