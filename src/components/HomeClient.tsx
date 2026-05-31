"use client";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/lang-context";
import type { Product } from "@/lib/products";

function fmt(cents: number) {
  return (cents / 100).toLocaleString("sk-SK", { style: "currency", currency: "EUR" });
}

const PERFUME_BRANDS = ["Hermès","Chanel","Dior","Tom Ford","Jo Malone","Byredo","Creed","Maison Margiela","Gucci","Parfums de Marly","Acqua di Parma","Amouage","Narciso Rodriguez","Valentino","Prada","Lancôme"];
const DROGERIA_BRANDS = ["La Roche-Posay","Vichy","CeraVe","Bioderma","Eucerin","Avène","NIVEA","Neutrogena","Garnier","L'Oréal","Dove","Lierac"];

const ALL_BRANDS = [
  { name: "Hermès",           origin: "Paris" },
  { name: "Chanel",           origin: "Paris" },
  { name: "Dior",             origin: "Paris" },
  { name: "Guerlain",         origin: "Paris" },
  { name: "Tom Ford",         origin: "New York" },
  { name: "Jo Malone",        origin: "London" },
  { name: "Byredo",           origin: "Stockholm" },
  { name: "Creed",            origin: "Paris" },
  { name: "Maison Margiela",  origin: "Paris" },
  { name: "Parfums de Marly", origin: "Paris" },
  { name: "Acqua di Parma",   origin: "Milano" },
  { name: "Amouage",          origin: "Muscat" },
  { name: "Gucci",            origin: "Firenze" },
  { name: "Valentino",        origin: "Roma" },
  { name: "Prada",            origin: "Milano" },
  { name: "Lancôme",          origin: "Paris" },
  { name: "Narciso Rodriguez",origin: "New York" },
  { name: "Nuxe",             origin: "Paris" },
  { name: "Roger & Gallet",   origin: "Paris" },
  { name: "La Roche-Posay",   origin: "Paris" },
  { name: "Vichy",            origin: "Vichy" },
  { name: "Bioderma",         origin: "Lyon" },
  { name: "Eucerin",          origin: "Hamburg" },
  { name: "Lierac",           origin: "Paris" },
];

export default function HomeClient({ featuredProducts }: { featuredProducts: Product[] }) {
  const { tr } = useLang();
  const h = tr.hero;
  const p = tr.parfumeria;
  const d = tr.drogeria;
  const s = tr.services;
  const r = tr.rez;
  const f = tr.footer;
  const b = tr.bestsellers;
  const story = tr.story;

  return (
    <>
      {/* Blobs */}
      <div className="blob-container" aria-hidden>
        <div className="blob blob-pink" />
        <div className="blob blob-cyan" />
        <div className="blob blob-purple" />
      </div>

      {/* ── HERO ── */}
      <section id="hero">
        <div className="hero-since">{h.since}</div>
        <h1 className="hero-h1">Parfuméria Victória</h1>
        <p className="hero-sub">{h.sub}</p>
        <div className="hero-btns">
          <Link href="/eshop" className="btn-dark">{h.cta1}</Link>
          <a href="#parfumeria" className="btn-outline">{h.cta2}</a>
        </div>

      </section>


      {/* ── SCENT STATEMENT ── */}
      <section className="scent-statement">
        <div className="scent-statement-bg" aria-hidden />
        <div className="scent-statement-inner reveal">
          <div className="scent-line-deco" aria-hidden>✦</div>
          <h2 className="scent-h2">
            {tr.scentStatement.line1}<br />
            <em>{tr.scentStatement.line2}</em><br />
            {tr.scentStatement.line3}
          </h2>
          <div className="scent-line-deco" aria-hidden>✦</div>
        </div>
      </section>

      {/* ── PARFUMÉRIA VICTÓRIA ── */}
      <section id="parfumeria" className="branch-hero section-wrap">
        <div className="branch-content">
          <div className="section-tag reveal">{p.tag}</div>
          <h2 className="section-title reveal rd1">
            {p.title1}<br />
            <span style={{ fontStyle: "italic", fontWeight: 300 }}>{p.title2}</span>
          </h2>
          <p className="section-sub reveal rd2">{p.sub}</p>
          <div className="branch-chips reveal rd3">
            {p.chips.map(c => <span key={c} className="chip">{c}</span>)}
          </div>
          <div className="reveal rd3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/eshop" className="btn-dark">{p.cta1}</Link>
            <a href="#rezervacia" className="btn-outline">{p.cta2}</a>
          </div>
        </div>
        <div className="branch-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/store-exterior.jpg" alt="Parfuméria Victória — exteriér" />
        </div>
      </section>

      {/* ── BRAND SHOWCASE ── */}
      <section className="brand-showcase section-wrap">
        <div className="brand-showcase-header">
          <div className="section-tag reveal">{tr.brandsShowcase.tag}</div>
          <h2 className="brand-showcase-title reveal rd1">{tr.brandsShowcase.title}</h2>
          <p className="brand-showcase-sub reveal rd2">{tr.brandsShowcase.sub}</p>
        </div>
        <div className="brand-showcase-grid reveal rd2">
          {ALL_BRANDS.map((brand, i) => (
            <div key={brand.name} className="brand-showcase-item" style={{ animationDelay: `${i * 0.04}s` }}>
              <span className="brand-showcase-name">{brand.name}</span>
              <span className="brand-showcase-origin">{brand.origin}</span>
            </div>
          ))}
        </div>
        <div className="brand-showcase-footer reveal rd3">
          <Link href="/eshop" className="btn-dark">{tr.brandsShowcase.cta}</Link>
        </div>
      </section>

      {/* ── STORY ── */}
      <section id="pribeh" className="story-split reveal">
        <div className="story-split-text">
          <div className="section-tag">{story.tag}</div>
          <h2 className="story-split-title">{story.title.split("\\n").join("\n")}</h2>
          <div className="story-split-line" />
          <p className="story-split-body">{story.p1}</p>
          <a href="#kontakt" className="btn-outline" style={{ marginTop: "1rem", display: "inline-block" }}>
            {tr.nav?.kontakt ?? "Kontakt"} →
          </a>
        </div>
        <div className="story-split-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/founder.jpg" alt="Victória — zakladateľka Parfuméria Victória" />
          <div className="story-split-caption">
            <p className="story-split-quote">{story.quote}</p>
            <span className="story-split-author">{story.quoteAuthor}</span>
          </div>
        </div>
      </section>


      {/* ── VICTORIA DROGÉRIA ── */}
      <section id="drogeria" className="branch-hero section-wrap reverse">
        <div className="branch-content">
          <div className="section-tag reveal">{d.tag}</div>
          <h2 className="section-title reveal rd1">
            {d.title1}<br />
            <span style={{ fontStyle: "italic", fontWeight: 300 }}>{d.title2}</span>
          </h2>
          <p className="section-sub reveal rd2">{d.sub}</p>
          <div className="branch-chips reveal rd3">
            {d.chips.map(c => <span key={c} className="chip">{c}</span>)}
          </div>
          <div className="reveal rd3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/eshop?cat=starostlivost" className="btn-dark">{d.cta1}</Link>
            <a href="#rezervacia" className="btn-outline">{d.cta2}</a>
          </div>
        </div>
        <div className="branch-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/store-gifts.jpg" alt="Victoria Drogéria — produkty" />
        </div>
      </section>


      {/* ── GALÉRIA ── */}
      <section id="galeria" className="gallery-section section-wrap">
        <div className="gallery-header">
          <div className="section-tag reveal">{tr.gallery.tag}</div>
          <h2 className="section-title reveal rd1">{tr.gallery.title}</h2>
          <p className="section-sub reveal rd2" style={{ margin: "1rem auto 0", textAlign: "center" }}>{tr.gallery.sub}</p>
        </div>
        <div className="gallery-grid-real reveal rd2">
          <div className="gallery-real-main">
            <img src="/images/store-guerlain.jpg" alt="Guerlain — Parfuméria Victória" />
          </div>
          <div className="gallery-real-side">
            <div className="gallery-real-item">
              <img src="/images/store-interior.jpg" alt="Interiér parfumérie" />
            </div>
            <div className="gallery-real-item">
              <img src="/images/store-shelves.jpg" alt="Regály s produktmi" />
            </div>
            <div className="gallery-real-item">
              <img src="/images/store-gifts.jpg" alt="Darčeková kozmetika" />
            </div>
            <div className="gallery-real-item">
              <img src="/images/store-exterior.jpg" alt="Exteriér — centrum Trenčína" />
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="sluzby" className="services-section section-wrap">
        <div className="section-tag reveal">{s.tag}</div>
        <h2 className="section-title reveal rd1">{s.title}</h2>
        <div className="services-grid reveal rd2">
          {s.items.map(item => (
            <div key={item.num} className="service-item">
              <div className="service-num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── RESERVATION ── */}
      <section id="rezervacia" className="rez-section">
        <div className="rez-inner">
          <div className="rez-left">
            <div className="section-tag reveal">{r.tag}</div>
            <h2 className="reveal rd1" style={{ whiteSpace: "pre-line" }}>{r.title}</h2>
            <p className="reveal rd2">{r.sub}</p>
            <div className="reveal rd3">
              <div className="rez-contact-item">
                <span>{r.addr}</span>
                <a href="https://share.google/j62cYvC8e6T2O43u5" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 400, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  {r.addrVal}
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>
              <div className="rez-contact-item">
                <span>{r.hours}</span>
                <strong>{r.hoursVal}</strong>
              </div>
              <div className="rez-contact-item">
                <span>{r.phone}</span>
                <strong>032 743 48 80</strong>
              </div>
            </div>
          </div>
          <div className="reveal rd2">
            <form>
              <div className="form-row-2">
                <div className="form-group">
                  <label>{r.fields.name}</label>
                  <input type="text" placeholder={r.namePh} required />
                </div>
                <div className="form-group">
                  <label>{r.fields.surname}</label>
                  <input type="text" placeholder={r.surnamePh} />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label>{r.fields.email}</label>
                  <input type="email" placeholder={r.emailPh} required />
                </div>
                <div className="form-group">
                  <label>{r.fields.tel}</label>
                  <input type="tel" placeholder={r.telPh} />
                </div>
              </div>
              <div className="form-group">
                <label>{r.fields.interest}</label>
                <select>
                  {r.options.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>{r.fields.msg}</label>
                <textarea placeholder={r.msgPh} />
              </div>
              <button type="submit" className="btn-submit">{r.submit}</button>
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="kontakt">
        <div className="footer-top">
          <div>
            <div className="footer-logo-wrap">
              <Image src="/images/logo-pv.png" alt="PV" width={48} height={48} style={{ objectFit:"contain", filter:"invert(1)", opacity:0.85 }} />
              <div>
                <div className="footer-brand-name">Parfuméria Victória</div>
                <div className="footer-brand-since">Since 1996</div>
              </div>
            </div>
            <p className="footer-tagline">{f.tagline}</p>
            <a
              href="https://www.instagram.com/parfumeria_victoria/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
              </svg>
              @parfumeria_victoria
            </a>
          </div>
          <div className="footer-col">
            <h4>{f.nav1}</h4>
            <ul>
              <li><a href="#parfumeria">{f.links.parfumeria}</a></li>
              <li><Link href="/eshop" style={{ color: "rgba(255,255,255,0.55)" }}>{f.links.eshop}</Link></li>
              <li><a href="#sluzby">{f.links.sluzby}</a></li>
              <li><a href="#rezervacia">{f.links.rez}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{f.nav2}</h4>
            <ul>
              <li><a href="#drogeria">{f.links.drogeria}</a></li>
              <li><Link href="/eshop?cat=starostlivost" style={{ color: "rgba(255,255,255,0.55)" }}>{f.links.produkty}</Link></li>
              <li><a href="#rezervacia">{f.links.konzultacia}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{f.nav3}</h4>
            <ul>
              <li>
                <a href="https://share.google/j62cYvC8e6T2O43u5" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Hviezdová 1, 911 01 Trenčín
                </a>
              </li>
              <li><a href="tel:+421327434880">032 743 48 80</a></li>
              <li><a href="mailto:info@parfumeria-victoria.sk">info@parfumeria-victoria.sk</a></li>
              <li style={{ marginTop: "0.8rem" }}>{f.hours1}</li>
              <li>{f.hours2}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{f.copy}</span>
          <div className="footer-links">
            <a href="#">{f.privacy}</a>
            <a href="#">{f.terms}</a>
          </div>
        </div>
        <span className="footer-wordmark" aria-hidden>Victória</span>
      </footer>
    </>
  );
}
