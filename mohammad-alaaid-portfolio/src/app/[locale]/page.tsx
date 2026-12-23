import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { copy, isLocale } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";

const fallbackProjects: Project[] = [
  { id: "sample-1", title: "Personal Portfolio", description: "A clean, responsive portfolio experience built to present work and ideas.", url: null, tech: ["Next.js", "TypeScript"], created_at: "" },
  { id: "sample-2", title: "Digital Workspace", description: "A concept for organizing tasks, notes, and everyday workflows.", url: null, tech: ["React", "UI/UX"], created_at: "" },
];

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const t = copy[locale];
  let projects = fallbackProjects;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("projects").select("id,title,description,url,tech,created_at").eq("published", true).order("created_at", { ascending: false });
    if (data) projects = data as Project[];
  } catch { /* Demo content is shown until Supabase is configured. */ }

  const skills = ["Next.js", "TypeScript", "React", "Node.js", "Python", "SQL", "UI / UX", "Git"];
  return <main className="container">
    <SiteHeader locale={locale}/>
    <section className="hero" id="home">
      <div className="eyebrow">{t.heroEyebrow}</div>
      <h1>{t.heroTitle}</h1>
      <p>{t.heroText}</p>
      <div className="actions">
        <a className="button" href="#work">{t.viewWork} <ArrowUpRight size={15}/></a>
        <a className="button secondary" href="#contact">{t.contactMe}</a>
      </div>
      <div className="availability"><span className="dot"/>{t.available}</div>
    </section>

    <section className="section" id="about">
      <div className="about-grid">
        <div><div className="eyebrow">{t.aboutLabel}</div><h2>{t.aboutTitle}</h2></div>
        <div><p className="section-copy">{t.aboutText}</p><div className="skill-list">{skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div></div>
      </div>
    </section>

    <section className="section" id="work">
      <div className="section-head"><div><div className="eyebrow">{t.workLabel}</div><h2>{t.workTitle}</h2></div><p className="section-copy">{t.workText}</p></div>
      <div className="project-grid">
        {projects.map((project, index) => <article className="project-card" key={project.id}>
          <div><div className="project-number">PROJECT / {String(index + 1).padStart(2, "0")}</div><h3>{project.title}</h3><p>{project.description}</p></div>
          <div className="project-meta"><span>{project.tech?.join(" · ") || "Selected work"}</span>{project.url ? <a className="text-link" href={project.url} target="_blank" rel="noreferrer">View project ↗</a> : <span>Case study</span>}</div>
        </article>)}
      </div>
    </section>

    <section className="section" id="contact">
      <div className="contact-box">
        <div><div className="eyebrow">{t.contactLabel}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
        <a className="button" href="mailto:hello@example.com">{t.emailMe} <ArrowUpRight size={15}/></a>
      </div>
    </section>
    <footer className="footer"><span>© {new Date().getFullYear()} Mohammad Alaaid. All rights reserved.</span><span>{t.footer}</span></footer>
  </main>;
}
