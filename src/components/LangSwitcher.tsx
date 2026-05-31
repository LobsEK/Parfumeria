"use client";
import { useLang } from "@/lib/lang-context";
import type { Lang } from "@/lib/translations";

const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "sk", label: "SK", flag: "🇸🇰" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
];

export default function LangSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.1rem" }}>
      {LANGS.map((l, i) => (
        <span key={l.code} style={{ display: "flex", alignItems: "center" }}>
          {i > 0 && <span style={{ color: "var(--border)", margin: "0 0.15rem", fontSize: "0.7rem" }}>|</span>}
          <button
            onClick={() => setLang(l.code)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: "0.65rem", letterSpacing: "0.12em", fontFamily: "var(--ff-b)",
              color: lang === l.code ? "var(--text)" : "var(--sub)",
              fontWeight: lang === l.code ? 500 : 300,
              padding: "0.2rem 0.35rem",
              transition: "color 0.2s",
              textTransform: "uppercase",
            }}
            aria-label={`Switch to ${l.label}`}
          >
            {l.label}
          </button>
        </span>
      ))}
    </div>
  );
}
