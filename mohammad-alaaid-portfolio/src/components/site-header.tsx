import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { copy } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const other = locale === "en" ? "ar" : "en";
  return <header className="site-header">
    <Link className="brand" href={`/${locale}`}>Mohammad<span>.</span></Link>
    <nav className="nav" aria-label="Main navigation">
      <a href={`/${locale}#home`}>{t.nav.home}</a>
      <a className="optional" href={`/${locale}#about`}>{t.nav.about}</a>
      <a href={`/${locale}#work`}>{t.nav.work}</a>
      <a className="optional" href={`/${locale}#contact`}>{t.nav.contact}</a>
      <Link className="optional" href={`/${locale}/login`}>{t.nav.dashboard}</Link>
      <Link className="lang-switch" href={`/${other}`}>{other.toUpperCase()}</Link>
    </nav>
  </header>;
}
