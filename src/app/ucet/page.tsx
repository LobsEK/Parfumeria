import { auth, signOut } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Image from "next/image";
import Link from "next/link";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/login");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: { orders: { orderBy: { createdAt: "desc" }, take: 5 } },
  });

  if (!user) redirect("/auth/login");

  const nextReward = 500;
  const progress = Math.min((user.loyaltyPoints % nextReward) / nextReward * 100, 100);

  return (
    <div className="account-page">
      <div className="blob-container" aria-hidden>
        <div className="blob blob-pink" style={{ top: "10%", left: "60%" }} />
        <div className="blob blob-cyan" style={{ bottom: "20%", left: "-5%" }} />
      </div>

      <nav className="account-nav">
        <Link href="/" className="nav-brand">
          <Image src="/images/logo-pv.png" alt="PV" width={36} height={36} style={{ objectFit: "contain" }} />
          <div>
            <div className="nav-brand-name">Parfuméria Victória</div>
            <div className="nav-brand-since">Since 1996</div>
          </div>
        </Link>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link href="/eshop" className="btn-outline" style={{ padding: "0.5rem 1.2rem", fontSize: "0.85rem" }}>E-shop</Link>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
            <button type="submit" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--sub)", fontSize: "0.9rem" }}>
              Odhlásiť sa
            </button>
          </form>
        </div>
      </nav>

      <div className="account-inner">
        <div className="account-header">
          {user.image ? (
            <Image src={user.image} alt={user.name ?? ""} width={72} height={72} style={{ borderRadius: "50%", objectFit: "cover" }} />
          ) : (
            <div className="account-avatar">{(user.name ?? "?")[0].toUpperCase()}</div>
          )}
          <div>
            <h1 className="account-name">{user.name}</h1>
            <p className="account-contact">{user.email ?? user.phone}</p>
          </div>
        </div>

        {/* Loyalty card */}
        <div className="loyalty-card">
          <div className="loyalty-top">
            <div>
              <div className="loyalty-label">Vernostné body</div>
              <div className="loyalty-points">{user.loyaltyPoints.toLocaleString("sk-SK")}</div>
            </div>
            <div className="loyalty-badge">
              {user.loyaltyPoints >= 2000 ? "💎 Premium" : user.loyaltyPoints >= 1000 ? "⭐ Silver" : "🌿 Starter"}
            </div>
          </div>
          <div className="loyalty-progress-wrap">
            <div className="loyalty-progress-bar">
              <div className="loyalty-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="loyalty-progress-label">
              {nextReward - (user.loyaltyPoints % nextReward)} bodov do ďalšej odmeny
            </div>
          </div>
          <div className="loyalty-info">
            Za každé 1 € nákupu získavate <strong>1 bod</strong>. 500 bodov = zľava 5 €.
          </div>
        </div>

        {/* Orders */}
        <div className="account-section">
          <h2 className="account-section-title">Posledné objednávky</h2>
          {user.orders.length === 0 ? (
            <div className="account-empty">
              <p>Zatiaľ žiadne objednávky.</p>
              <Link href="/eshop" className="btn-dark" style={{ marginTop: "1rem", display: "inline-block" }}>Prejsť do e-shopu</Link>
            </div>
          ) : (
            <div className="orders-list">
              {user.orders.map((order: { id: string; createdAt: Date; total: number; pointsEarned: number }) => (
                <div key={order.id} className="order-row">
                  <div>
                    <div className="order-id">#{order.id.slice(-8).toUpperCase()}</div>
                    <div className="order-date">{new Date(order.createdAt).toLocaleDateString("sk-SK")}</div>
                  </div>
                  <div className="order-right">
                    <div className="order-total">{(order.total / 100).toLocaleString("sk-SK", { style: "currency", currency: "EUR" })}</div>
                    <div className="order-points">+{order.pointsEarned} bodov</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
