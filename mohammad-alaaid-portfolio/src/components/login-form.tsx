"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { copy, type Locale } from "@/lib/i18n";

export function LoginForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      router.push(`/${locale}/dashboard`);
      router.refresh();
    } catch {
      setError(t.loginError);
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={submit}>
    <label className="form-field">{t.email}<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)}/></label>
    <label className="form-field">{t.password}<input type="password" autoComplete="current-password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)}/></label>
    {error && <p className="error" role="alert">{error}</p>}
    <button className="button" style={{width:"100%"}} disabled={busy}>{busy ? "..." : t.login}</button>
  </form>;
}
