"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/lang-context";
import LangSwitcher from "./LangSwitcher";
import { useSession } from "next-auth/react";

const PARFUMERIA_ITEMS = [
  { label: "Parfémy pre ženy", href: "/eshop?cat=zeny", icon: "🌸" },
  { label: "Parfémy pre mužov", href: "/eshop?cat=muzi", icon: "🌿" },
  { label: "Unisex & niche", href: "/eshop?cat=unisex", icon: "✦" },
  { label: "Darčekové sety", href: "/eshop?cat=sety", icon: "🎁" },
  { label: "Miniatiúry", href: "/eshop?cat=miniatury", icon: "◆" },
  { label: "Novinky", href: "/eshop?cat=novinky", icon: "★" },
];

const DROGERIA_ITEMS = [
  { label: "Starostlivosť o tvár", href: "/eshop?cat=tvar", icon: "✿" },
  { label: "Starostlivosť o telo", href: "/eshop?cat=telo", icon: "◈" },
  { label: "Vlasová kozmetika", href: "/eshop?cat=vlasy", icon: "✦" },
  { label: "Slnečná ochrana", href: "/eshop?cat=sun", icon: "☀" },
  { label: "Dekoratívna kozmetika", href: "/eshop?cat=makeup", icon: "◆" },
  { label: "Špeciálna starostlivosť", href: "/eshop?cat=special", icon: "★" },
];

const GIFTS_ITEMS = [
  { label: "Darčeky do 30 €", href: "/eshop?gift=30", icon: "🎀" },
  { label: "Darčeky do 60 €", href: "/eshop?gift=60", icon: "🎁" },
  { label: "Luxusné darčeky", href: "/eshop?gift=luxury", icon: "✦" },
  { label: "Darčekové poukazy", href: "/eshop?gift=voucher", icon: "◆" },
];

const BRANDS_PARFUM = ["Hermès","Chanel","Dior","Tom Ford","Jo Malone","Byredo","Creed","Maison Margiela","Gucci","Parfums de Marly","Acqua di Parma","Amouage","Narciso Rodriguez","Valentino","Prada","Lancôme","Guerlain"];
const BRANDS_DROG = ["La Roche-Posay","Vichy","CeraVe","Bioderma","Eucerin","Avène","NIVEA","Neutrogena","Lierac","Nuxe"];

type DropdownKey = "parfumeria" | "drogeria" | "znacky" | "gifts" | null;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const { tr } = useLang();
  const { data: session } = useSession();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const openDropdown = (key: DropdownKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(key);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  const close = () => { setMobileOpen(false); setMobileSection(null); };

  return (
    <>
      {/* ── MOBILE MENU ── */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={close} aria-label="Zavrieť">✕</button>
        <div className="mobile-logo">
          <Image src="/images/logo-pv.png" alt="PV" width={44} height={44} style={{ objectFit: "contain" }} />
          <div>
            <div style={{ fontFamily: "var(--ff-h)", fontSize: "1rem" }}>Parfuméria Victória</div>
            <div style={{ fontSize: "0.6rem", letterSpacing: "0.22em", color: "var(--sub)", textTransform: "uppercase" }}>Since 1996</div>
          </div>
        </div>

        <div className="mobile-nav-list">
          {[
            { key: "parfumeria", label: "Parfuméria", items: PARFUMERIA_ITEMS },
            { key: "drogeria", label: "Drogéria", items: DROGERIA_ITEMS },
            { key: "gifts", label: "Gifts", items: GIFTS_ITEMS },
          ].map(section => (
            <div key={section.key} className="mobile-section">
              <button
                className="mobile-section-toggle"
                onClick={() => setMobileSection(mobileSection === section.key ? null : section.key)}
              >
                {section.label}
                <span className={`mobile-chevron ${mobileSection === section.key ? "open" : ""}`}>›</span>
              </button>
              {mobileSection === section.key && (
                <div className="mobile-section-items">
                  {section.items.map(item => (
                    <Link key={item.href} href={item.href} onClick={close} className="mobile-item">
                      <span className="mobile-item-icon">{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="mobile-section">
            <button
              className="mobile-section-toggle"
              onClick={() => setMobileSection(mobileSection === "znacky" ? null : "znacky")}
            >
              Značky
              <span className={`mobile-chevron ${mobileSection === "znacky" ? "open" : ""}`}>›</span>
            </button>
            {mobileSection === "znacky" && (
              <div className="mobile-brands-grid">
                {[...BRANDS_PARFUM, ...BRANDS_DROG].map(b => (
                  <Link key={b} href={`/eshop?brand=${encodeURIComponent(b)}`} onClick={close} className="mobile-brand-pill">
                    {b}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="#kontakt" onClick={close} className="mobile-section-toggle" style={{ display: "flex", justifyContent: "space-between" }}>
            Kontakt
          </Link>
        </div>

        <div className="mobile-footer-row">
          <LangSwitcher />
          {session?.user ? (
            <Link href="/ucet" onClick={close} className="mobile-cta">{session.user.name?.split(" ")[0] ?? "Môj účet"}</Link>
          ) : (
            <Link href="/auth/login" onClick={close} className="mobile-cta">Prihlásiť sa</Link>
          )}
        </div>
      </div>

      {/* ── DESKTOP NAV ── */}
      <nav className={scrolled ? "scrolled" : ""}>
        <Link href="/" className="nav-brand">
          <Image src="/images/logo-pv.png" alt="Parfuméria Victória" width={36} height={36} style={{ objectFit: "contain" }} />
          <div>
            <div className="nav-brand-name">Parfuméria Victória</div>
            <div className="nav-brand-since">Since 1996</div>
          </div>
        </Link>

        <ul className="nav-links">
          {/* Parfuméria */}
          <li
            className="nav-item-drop"
            onMouseEnter={() => openDropdown("parfumeria")}
            onMouseLeave={scheduleClose}
          >
            <a href="#parfumeria" className={activeDropdown === "parfumeria" ? "active" : ""}>
              Parfuméria <span className="nav-chevron">›</span>
            </a>
            {activeDropdown === "parfumeria" && (
              <div className="nav-dropdown" onMouseEnter={() => openDropdown("parfumeria")} onMouseLeave={scheduleClose}>
                <div className="nav-drop-title">Parfuméria Victória</div>
                <div className="nav-drop-grid">
                  {PARFUMERIA_ITEMS.map(item => (
                    <Link key={item.href} href={item.href} className="nav-drop-item">
                      <span className="nav-drop-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>

          {/* Drogéria */}
          <li
            className="nav-item-drop"
            onMouseEnter={() => openDropdown("drogeria")}
            onMouseLeave={scheduleClose}
          >
            <a href="#drogeria" className={activeDropdown === "drogeria" ? "active" : ""}>
              Drogéria <span className="nav-chevron">›</span>
            </a>
            {activeDropdown === "drogeria" && (
              <div className="nav-dropdown" onMouseEnter={() => openDropdown("drogeria")} onMouseLeave={scheduleClose}>
                <div className="nav-drop-title">Victoria Drogéria</div>
                <div className="nav-drop-grid">
                  {DROGERIA_ITEMS.map(item => (
                    <Link key={item.href} href={item.href} className="nav-drop-item">
                      <span className="nav-drop-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>

          {/* Značky */}
          <li
            className="nav-item-drop"
            onMouseEnter={() => openDropdown("znacky")}
            onMouseLeave={scheduleClose}
          >
            <a className={activeDropdown === "znacky" ? "active" : ""} style={{ cursor: "pointer" }}>
              Značky <span className="nav-chevron">›</span>
            </a>
            {activeDropdown === "znacky" && (
              <div className="nav-dropdown nav-dropdown-brands" onMouseEnter={() => openDropdown("znacky")} onMouseLeave={scheduleClose}>
                <div className="nav-drop-brands-section">
                  <div className="nav-drop-category">Parfémy</div>
                  <div className="nav-brands-grid">
                    {BRANDS_PARFUM.map(b => (
                      <Link key={b} href={`/eshop?brand=${encodeURIComponent(b)}`} className="nav-brand-item">{b}</Link>
                    ))}
                  </div>
                </div>
                <div className="nav-drop-divider-h" />
                <div className="nav-drop-brands-section">
                  <div className="nav-drop-category">Drogéria & starostlivosť</div>
                  <div className="nav-brands-grid">
                    {BRANDS_DROG.map(b => (
                      <Link key={b} href={`/eshop?brand=${encodeURIComponent(b)}`} className="nav-brand-item">{b}</Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </li>

          {/* Gifts */}
          <li
            className="nav-item-drop"
            onMouseEnter={() => openDropdown("gifts")}
            onMouseLeave={scheduleClose}
          >
            <a className={activeDropdown === "gifts" ? "active" : ""} style={{ cursor: "pointer" }}>
              Gifts <span className="nav-chevron">›</span>
            </a>
            {activeDropdown === "gifts" && (
              <div className="nav-dropdown" onMouseEnter={() => openDropdown("gifts")} onMouseLeave={scheduleClose}>
                <div className="nav-drop-title">Darčeky & inšpirácia</div>
                <div className="nav-drop-grid">
                  {GIFTS_ITEMS.map(item => (
                    <Link key={item.href} href={item.href} className="nav-drop-item">
                      <span className="nav-drop-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>

          <li><a href="#kontakt">Kontakt</a></li>
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <LangSwitcher />
          {session?.user ? (
            <Link href="/ucet" className="nav-account-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
              </svg>
              <span>{session.user.name?.split(" ")[0] ?? "Účet"}</span>
            </Link>
          ) : (
            <Link href="/auth/login" className="nav-cta">Prihlásiť sa</Link>
          )}
          <button
            className={`nav-burger ${mobileOpen ? "open" : ""}`}
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </>
  );
}
