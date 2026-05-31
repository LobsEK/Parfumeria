"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

const CATEGORIES = ["všetky", "dámske", "pánske", "unisex", "starostlivosť"] as const;

function fmt(cents: number) {
  return (cents / 100).toLocaleString("sk-SK", { style: "currency", currency: "EUR" });
}

export default function EshopClient({ products }: { products: Product[] }) {
  const [cat, setCat] = useState<string>("všetky");
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { items, add, remove, setQty, count, total } = useCart();

  const filtered = cat === "všetky" ? products : products.filter(p => p.category === cat);

  async function checkout() {
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else setLoading(false);
  }

  return (
    <>
      {/* Nav */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:200,height:64,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 2.5rem",background:"rgba(255,255,255,0.93)",borderBottom:"1px solid var(--border)",backdropFilter:"blur(14px)"}}>
        <Link href="/" className="nav-logo">
          <div className="nav-logo-icon">V</div>
          <div>
            <div className="nav-logo-name">Parfuméria Victória</div>
            <div className="nav-logo-since">Since 1996</div>
          </div>
        </Link>
        <div style={{display:"flex",alignItems:"center",gap:"1.5rem"}}>
          <Link href="/" style={{fontSize:"0.62rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--sub)",textDecoration:"none"}}>← Domov</Link>
          {count() > 0 && (
            <button onClick={() => setCartOpen(true)} style={{display:"flex",alignItems:"center",gap:"0.6rem",background:"var(--text)",color:"white",border:"none",padding:"0.5rem 1.2rem",cursor:"pointer",fontSize:"0.62rem",letterSpacing:"0.15em",textTransform:"uppercase"}}>
              Košík <span style={{background:"#9c6b3c",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.65rem"}}>{count()}</span>
            </button>
          )}
        </div>
      </nav>

      {/* Page header */}
      <div style={{paddingTop:64,background:"var(--off)",borderBottom:"1px solid var(--border)"}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"4rem 5rem 3rem"}}>
          <div className="section-label">Online obchod</div>
          <h1 className="display">Prémiové Parfémy</h1>
          <p style={{fontSize:"0.85rem",color:"var(--sub)",marginTop:"1rem",maxWidth:500}}>Objednajte online, doručíme po celom Slovensku. Osobný odber v Trenčíne zdarma.</p>
        </div>
        {/* Filter */}
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 5rem 2rem",display:"flex",gap:"0.8rem",flexWrap:"wrap"}}>
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                fontSize:"0.6rem",letterSpacing:"0.2em",textTransform:"uppercase",
                padding:"0.5rem 1.2rem",border:"1px solid",cursor:"pointer",
                background: cat === c ? "var(--text)" : "transparent",
                color: cat === c ? "white" : "var(--sub)",
                borderColor: cat === c ? "var(--text)" : "var(--border)",
                transition:"all 0.2s",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <div style={{maxWidth:1200,margin:"0 auto",padding:"4rem 5rem",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"2rem"}}>
        {filtered.map(p => (
          <div key={p.id} className="product-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.name} />
            <div className="product-info">
              <div className="product-brand">{p.brand}</div>
              <div className="product-name">{p.name}</div>
              <div className="product-size">{p.size}</div>
              <div className="product-price">{fmt(p.price)}</div>
              <p style={{fontSize:"0.78rem",color:"var(--sub)",margin:"0.6rem 0 1rem",lineHeight:1.6}}>{p.description}</p>
              <div className="product-actions">
                <button className="btn-primary" style={{flex:1,textAlign:"center"}} onClick={() => add(p)}>
                  Pridať do košíka
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart drawer */}
      {cartOpen && (
        <div style={{position:"fixed",inset:0,zIndex:300,display:"flex"}}>
          <div style={{flex:1,background:"rgba(20,17,14,0.4)"}} onClick={() => setCartOpen(false)} />
          <div style={{width:420,background:"var(--white)",height:"100%",overflowY:"auto",padding:"2rem",display:"flex",flexDirection:"column",gap:"1.5rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h2 style={{fontFamily:"var(--ff-h)",fontWeight:300,fontSize:"1.8rem"}}>Košík</h2>
              <button onClick={() => setCartOpen(false)} style={{background:"none",border:"none",cursor:"pointer",fontSize:"1.2rem",color:"var(--sub)"}}>✕</button>
            </div>

            {items.length === 0 ? (
              <p style={{color:"var(--sub)",fontSize:"0.85rem"}}>Košík je prázdny.</p>
            ) : (
              <>
                {items.map(({ product: p, qty }) => (
                  <div key={p.id} style={{display:"flex",gap:"1rem",paddingBottom:"1.5rem",borderBottom:"1px solid var(--border)"}}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} style={{width:80,height:100,objectFit:"cover"}} />
                    <div style={{flex:1}}>
                      <div style={{fontSize:"0.6rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--sub)"}}>{p.brand}</div>
                      <div style={{fontFamily:"var(--ff-h)",fontSize:"1.05rem"}}>{p.name}</div>
                      <div style={{fontSize:"0.75rem",color:"var(--sub)"}}>{p.size}</div>
                      <div style={{display:"flex",alignItems:"center",gap:"0.8rem",marginTop:"0.6rem"}}>
                        <button onClick={() => setQty(p.id, qty - 1)} style={{width:24,height:24,border:"1px solid var(--border)",background:"none",cursor:"pointer"}}>−</button>
                        <span style={{fontSize:"0.85rem"}}>{qty}</span>
                        <button onClick={() => setQty(p.id, qty + 1)} style={{width:24,height:24,border:"1px solid var(--border)",background:"none",cursor:"pointer"}}>+</button>
                        <button onClick={() => remove(p.id)} style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer",color:"var(--sub)",fontSize:"0.75rem"}}>odstrániť</button>
                      </div>
                      <div style={{marginTop:"0.4rem",fontWeight:400}}>{fmt(p.price * qty)}</div>
                    </div>
                  </div>
                ))}

                <div style={{borderTop:"1px solid var(--border)",paddingTop:"1rem",display:"flex",justifyContent:"space-between",fontSize:"0.9rem",fontWeight:400}}>
                  <span>Spolu</span>
                  <span style={{fontFamily:"var(--ff-h)",fontSize:"1.3rem"}}>{fmt(total())}</span>
                </div>
                <p style={{fontSize:"0.72rem",color:"var(--sub)"}}>Doprava od 4,90 € · Osobný odber Trenčín zdarma</p>

                <button className="btn-primary" onClick={checkout} disabled={loading} style={{width:"100%",padding:"1rem",textAlign:"center",opacity:loading?0.7:1}}>
                  {loading ? "Presmerúvame..." : "Zaplatiť bezpečne →"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating cart badge */}
      {count() > 0 && !cartOpen && (
        <button className="cart-badge" onClick={() => setCartOpen(true)}>
          Košík <span className="cart-count">{count()}</span>
        </button>
      )}
    </>
  );
}
