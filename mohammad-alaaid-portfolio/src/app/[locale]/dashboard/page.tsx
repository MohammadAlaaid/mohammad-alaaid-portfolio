import { notFound } from "next/navigation";
import Link from "next/link";
import { isLocale, copy } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";
import { addProject, deleteProject, signOut } from "./actions";

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const t = copy[locale];
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <main className="container"><div className="login-wrap"><section className="login-card"><h1>{t.loginTitle}</h1><p>{t.loginText}</p><Link className="button" href={`/${locale}/login`}>{t.signIn}</Link></section></div></main>;
  const { data } = await supabase.from("projects").select("id,title,description,url,tech,created_at").order("created_at", { ascending: false });
  const projects = (data ?? []) as Project[];

  return <main className="container dashboard">
    <header className="dashboard-top"><div><div className="eyebrow">MOHAMMAD / ADMIN</div><h1>{t.dashboardTitle}</h1><p className="section-copy">{t.dashboardText}</p></div>
      <div style={{display:"flex",gap:10,alignItems:"center"}}><Link className="button secondary" href={`/${locale}`}>{t.backHome}</Link><form action={signOut}><button className="button" type="submit">{t.signOut}</button></form></div>
    </header>
    <div className="dashboard-grid">
      <section className="panel"><h2>{t.addProject}</h2>
        <form action={addProject}>
          <label className="form-field">{t.projectTitle}<input name="title" minLength={2} maxLength={100} required/></label>
          <label className="form-field">{t.projectDescription}<textarea name="description" rows={3} minLength={5} maxLength={500} required/></label>
          <label className="form-field">{t.projectUrl}<input name="url" type="url" placeholder="https://..."/></label>
          <label className="form-field">{t.tech} (comma separated)<input name="tech" placeholder="Next.js, TypeScript"/></label>
          <button className="button" type="submit">{t.save}</button>
        </form>
      </section>
      <section className="panel"><h2>{t.nav.work} ({projects.length})</h2>
        {projects.length === 0 ? <p className="empty">{t.noProjects}</p> : projects.map(project => <div className="project-row" key={project.id}>
          <div><strong>{project.title}</strong><p>{project.description}</p></div>
          <form action={deleteProject}><input type="hidden" name="id" value={project.id}/><button className="small-button danger" type="submit">{t.delete}</button></form>
        </div>)}
      </section>
    </div>
  </main>;
}
