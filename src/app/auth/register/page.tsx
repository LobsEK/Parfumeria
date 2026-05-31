"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, identifier, password }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error); setLoading(false); return; }
    await signIn("credentials", { identifier, password, redirect: false });
    router.push("/ucet");
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", border: "1px solid #EBEBEB", background: "#FFFCF9",
    padding: "0.75rem 1rem", fontFamily: "'Maven Pro', system-ui, sans-serif",
    fontSize: "0.85rem", color: "#111", outline: "none", borderRadius: 4,
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: "0.58rem", letterSpacing: "0.2em",
    textTransform: "uppercase", color: "#888480", marginBottom: "0.4rem",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem 1.5rem", background: "#FFFCF9", position: "relative", overflow: "hidden",
      fontFamily: "'Maven Pro', system-ui, sans-serif",
    }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "#FE79AA", filter: "blur(120px)", opacity: 0.13, top: -150, left: -150 }} />
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "#D400FF", filter: "blur(120px)", opacity: 0.07, bottom: -100, right: -100 }} />
      </div>

      <div style={{
        background: "#fff", border: "1px solid #EBEBEB", borderRadius: 16,
        padding: "2.5rem", width: "100%", maxWidth: 440,
        position: "relative", zIndex: 1, boxShadow: "0 4px 40px rgba(0,0,0,0.07)",
      }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", color: "#888480", fontSize: "0.78rem", letterSpacing: "0.08em", marginBottom: "1.5rem" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          Späť
        </Link>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none", color: "#111", marginBottom: "2rem" }}>
          <Image src="/images/logo-pv.png" alt="PV" width={44} height={44} style={{ objectFit: "contain" }} />
          <div>
            <div style={{ fontFamily: "'Mate SC', Georgia, serif", fontSize: "1.05rem" }}>Parfuméria Victória</div>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#888480" }}>Since 1996</div>
          </div>
        </Link>

        <h1 style={{ fontFamily: "'Mate SC', Georgia, serif", fontSize: "1.8rem", fontWeight: 400, color: "#111", marginBottom: "0.3rem" }}>Vytvoriť účet</h1>
        <p style={{ color: "#888480", fontSize: "0.9rem", marginBottom: "1.8rem" }}>Zbierajte vernostné body pri každom nákupe</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <button onClick={() => signIn("google", { callbackUrl: "/ucet" })} style={{
            display: "flex", alignItems: "center", gap: "0.75rem", justifyContent: "center",
            width: "100%", padding: "0.8rem 1.2rem", border: "1.5px solid #EBEBEB",
            borderRadius: 6, background: "#fff", fontFamily: "'Maven Pro', system-ui, sans-serif",
            fontSize: "0.9rem", color: "#111", cursor: "pointer",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Registrovať cez Google
          </button>
          <button onClick={() => signIn("microsoft-entra-id", { callbackUrl: "/ucet" })} style={{
            display: "flex", alignItems: "center", gap: "0.75rem", justifyContent: "center",
            width: "100%", padding: "0.8rem 1.2rem", border: "1.5px solid #EBEBEB",
            borderRadius: 6, background: "#fff", fontFamily: "'Maven Pro', system-ui, sans-serif",
            fontSize: "0.9rem", color: "#111", cursor: "pointer",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#f25022" d="M1 1h10v10H1z"/><path fill="#00a4ef" d="M13 1h10v10H13z"/><path fill="#7fba00" d="M1 13h10v10H1z"/><path fill="#ffb900" d="M13 13h10v10H13z"/></svg>
            Registrovať cez Microsoft
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", margin: "1.5rem 0", color: "#888480", fontSize: "0.8rem" }}>
          <div style={{ flex: 1, height: 1, background: "#EBEBEB" }} />
          <span>alebo</span>
          <div style={{ flex: 1, height: 1, background: "#EBEBEB" }} />
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div style={{ background: "#fff0f0", border: "1px solid #fcc", color: "#c00", borderRadius: 6, padding: "0.6rem 0.9rem", fontSize: "0.85rem", marginBottom: "1rem" }}>
              {error}
            </div>
          )}
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Celé meno</label>
            <input type="text" placeholder="Meno Priezvisko" value={name} onChange={e => setName(e.target.value)} required style={inputStyle} />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email alebo telefónne číslo</label>
            <input type="text" placeholder="vas@email.sk alebo +421..." value={identifier} onChange={e => setIdentifier(e.target.value)} required style={inputStyle} />
          </div>
          <div style={{ marginBottom: "1.2rem" }}>
            <label style={labelStyle}>Heslo</label>
            <input type="password" placeholder="Min. 8 znakov" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required style={inputStyle} />
          </div>
          <button type="submit" disabled={loading} style={{
            width: "100%", padding: "1rem", border: "none", cursor: "pointer",
            background: "#111", color: "#fff", fontFamily: "'Maven Pro', system-ui, sans-serif",
            fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase",
            fontWeight: 500, borderRadius: 6, opacity: loading ? 0.7 : 1,
          }}>
            {loading ? "Vytváranie…" : "Vytvoriť účet"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.88rem", color: "#888480" }}>
          Máte účet?{" "}
          <Link href="/auth/login" style={{ color: "#111", fontWeight: 500, textDecoration: "underline" }}>Prihlásiť sa</Link>
        </p>
      </div>
    </div>
  );
}
