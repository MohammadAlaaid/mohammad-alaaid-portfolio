import { notFound } from "next/navigation";
import Link from "next/link";
import { isLocale, copy } from "@/lib/i18n";
import { LoginForm } from "@/components/login-form";

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const t = copy[rawLocale];
  return <main className="container">
    <header className="site-header"><Link className="brand" href={`/${rawLocale}`}>Mohammad<span>.</span></Link><Link className="text-link" href={`/${rawLocale}`}>{t.backHome}</Link></header>
    <div className="login-wrap"><section className="login-card">
      <div className="eyebrow">PRIVATE AREA</div><h1>{t.loginTitle}</h1><p className="section-copy">{t.loginText}</p>
      <LoginForm locale={rawLocale}/>
    </section></div>
  </main>;
}
