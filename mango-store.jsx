
import { useState, useEffect, useRef } from "react";

const FONT_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&family=Pinyon+Script&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #D4A017;
    --gold-light: #F5C842;
    --gold-pale: #FDF3DC;
    --orange: #E8621A;
    --orange-light: #F4844A;
    --green: #3A6B35;
    --green-light: #5A9E52;
    --cream: #FBF5E6;
    --brown: #4A2C0A;
    --text: #2C1A0E;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--text);
    overflow-x: hidden;
  }

  .serif { font-family: 'Cormorant Garamond', serif; }
  .script { font-family: 'Pinyon Script', cursive; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(-3deg); }
    50% { transform: translateY(-18px) rotate(3deg); }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes ripple {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
  }

  .hero-bg {
    background: linear-gradient(135deg, #2C1A0E 0%, #4A2C0A 30%, #7A4010 60%, #3A6B35 100%);
    position: relative;
    overflow: hidden;
  }
  .hero-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 70% 40%, rgba(212,160,23,0.25) 0%, transparent 60%),
                radial-gradient(ellipse at 20% 80%, rgba(58,107,53,0.2) 0%, transparent 50%);
  }

  .grain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--gold), var(--orange));
    color: white;
    border: none;
    padding: 14px 32px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    border-radius: 2px;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(212,160,23,0.4);
  }
  .btn-primary:active::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.2);
    border-radius: 50%;
    animation: ripple 0.4s ease-out;
  }

  .card-hover {
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease;
  }
  .card-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 60px rgba(74,44,10,0.2);
  }

  .nav-link {
    color: rgba(255,255,255,0.85);
    text-decoration: none;
    font-size: 13px;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-weight: 500;
    transition: color 0.2s;
    cursor: pointer;
    background: none;
    border: none;
    font-family: 'DM Sans', sans-serif;
  }
  .nav-link:hover { color: var(--gold-light); }

  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(38px, 6vw, 64px);
    font-weight: 300;
    line-height: 1.1;
    color: var(--brown);
  }

  .divider {
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), var(--orange));
    margin: 16px 0;
  }

  input, select {
    width: 100%;
    padding: 12px 16px;
    border: 1.5px solid rgba(74,44,10,0.2);
    border-radius: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    background: white;
    color: var(--text);
    transition: border-color 0.2s;
    outline: none;
  }
  input:focus, select:focus {
    border-color: var(--gold);
  }

  .toast {
    position: fixed;
    bottom: 32px;
    right: 32px;
    background: var(--brown);
    color: white;
    padding: 14px 24px;
    border-radius: 4px;
    font-size: 14px;
    z-index: 9999;
    animation: fadeUp 0.3s ease, slideIn 0.3s ease;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }
`;

const MangoEmoji = ({ style = {} }) => (
  <span style={{ fontSize: "inherit", ...style }}>🥭</span>
);

const StarRating = ({ n = 5 }) => (
  <span style={{ color: "#F5C842", fontSize: 16 }}>{"★".repeat(n)}</span>
);

const products = [
  {
    id: 1,
    name: "The Connoisseur's Dozen",
    qty: "1 Dozen (12 Mangoes)",
    weight: "~1.2–1.5 kg",
    price: 699,
    mrp: 899,
    tag: "Most Popular",
    desc: "Handpicked, perfectly ripened Alphonso mangoes direct from Ratnagiri orchards. Each mango is graded A+ for aroma, sweetness, and fibre-free pulp.",
    emoji: "🥭",
    badge: "🌟",
  },
  {
    id: 2,
    name: "The Royal Double Dozen",
    qty: "2 Dozen (24 Mangoes)",
    weight: "~2.5–3 kg",
    price: 1299,
    mrp: 1699,
    tag: "Best Value",
    desc: "The perfect choice for families and gifting. Double the joy, double the flavour. Share the king of mangoes with everyone you love.",
    emoji: "🥭🥭",
    badge: "👑",
  },
  {
    id: 3,
    name: "The Premium Half Dozen",
    qty: "½ Dozen (6 Mangoes)",
    weight: "~600–750 g",
    price: 399,
    mrp: 499,
    tag: "Try First",
    desc: "New to Ratnagiri Alphonso? Start with our signature half-dozen. Perfect for solo indulgence or a premium treat for two.",
    emoji: "🥭",
    badge: "✨",
  },
];

const testimonials = [
  { name: "Priya Sharma", city: "Mumbai", text: "Kunal's mangoes are unlike anything from the market. The aroma fills the entire kitchen — pure Ratnagiri magic!", stars: 5, initials: "PS" },
  { name: "Rahul Mehta", city: "Pune", text: "We've been ordering every season for 4 years. Consistent quality, fresh delivery, and that unmistakable Alphonso taste.", stars: 5, initials: "RM" },
  { name: "Anita Joshi", city: "Bangalore", text: "Gifted these to my parents and they called it the best gift ever. The mangoes were perfectly ripe and absolutely divine.", stars: 5, initials: "AJ" },
  { name: "Deepak Naik", city: "Thane", text: "No fibres, zero sourness, just golden sweetness. Exactly what a Hapus should taste like. Ordering again this week!", stars: 5, initials: "DN" },
];

export default function MangoStore() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [toast, setToast] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", city: "", pin: "", payment: "upi", upi: "", card: "", expiry: "", cvv: "" });

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`✓ ${product.name} added to cart`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleOrder = () => {
    setOrderPlaced(true);
    setCart([]);
    setCheckoutStep(1);
  };

  const scrollTo = (id) => {
    setPage("home");
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      <style>{FONT_STYLE}</style>
      <div className="grain" />

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: "rgba(44,26,14,0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(212,160,23,0.2)",
        padding: "0 5vw",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
        <button onClick={() => { setPage("home"); setOrderPlaced(false); }} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>🥭</span>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: "#F5C842", letterSpacing: 1 }}>Dhundhur Mangoes</div>
            <div style={{ fontSize: 9, color: "rgba(245,200,66,0.6)", letterSpacing: 3, textTransform: "uppercase" }}>Ratnagiri · Since 1987</div>
          </div>
        </button>

        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <button className="nav-link" onClick={() => scrollTo("about")}>About</button>
          <button className="nav-link" onClick={() => scrollTo("products")}>Mangoes</button>
          <button className="nav-link" onClick={() => { setPage("order"); setOrderPlaced(false); }}>Order</button>
          <button onClick={() => { setCartOpen(true); }} style={{
            background: "rgba(212,160,23,0.15)", border: "1px solid rgba(212,160,23,0.4)",
            borderRadius: 4, padding: "8px 16px", cursor: "pointer",
            color: "#F5C842", fontSize: 13, fontFamily: "'DM Sans', sans-serif",
            display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s",
            letterSpacing: 0.5,
          }}>
            🛒 {cartCount > 0 && <span style={{ background: "var(--orange)", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "white", fontWeight: 700 }}>{cartCount}</span>}
            {cartCount === 0 ? "Cart" : `₹${total.toLocaleString()}`}
          </button>
        </div>
      </nav>

      {/* ── CART DRAWER ── */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 2000 }}>
          <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} />
          <div style={{
            position: "absolute", right: 0, top: 0, bottom: 0, width: 400,
            background: "var(--cream)", boxShadow: "-20px 0 60px rgba(0,0,0,0.3)",
            display: "flex", flexDirection: "column", animation: "slideIn 0.3s ease",
          }}>
            <div style={{ padding: "24px 28px", borderBottom: "1px solid rgba(74,44,10,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="serif" style={{ fontSize: 28, fontWeight: 300 }}>Your Cart</span>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "var(--brown)", opacity: 0.5, lineHeight: 1 }}>×</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", opacity: 0.4 }}>
                  <div style={{ fontSize: 48 }}>🥭</div>
                  <div style={{ marginTop: 12, fontSize: 14 }}>Your cart is empty</div>
                </div>
              ) : cart.map(item => (
                <div key={item.id} style={{ borderBottom: "1px solid rgba(74,44,10,0.08)", paddingBottom: 20, marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 15 }}>{item.name}</div>
                      <div style={{ fontSize: 13, opacity: 0.6, marginTop: 2 }}>{item.qty}</div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", cursor: "pointer", opacity: 0.4, fontSize: 18, lineHeight: 1 }}>×</button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: "50%", border: "1.5px solid rgba(74,44,10,0.2)", background: "white", cursor: "pointer", fontSize: 16, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                      <span style={{ fontSize: 15, fontWeight: 600, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: "1.5px solid rgba(74,44,10,0.2)", background: "white", cursor: "pointer", fontSize: 16, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                    </div>
                    <span style={{ fontWeight: 700, color: "var(--orange)", fontSize: 17 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: "20px 28px", borderTop: "2px solid rgba(74,44,10,0.1)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontSize: 16, fontWeight: 500 }}>Total</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: "var(--orange)", fontFamily: "'Cormorant Garamond', serif" }}>₹{total.toLocaleString()}</span>
                </div>
                <button className="btn-primary" style={{ width: "100%" }} onClick={() => { setCartOpen(false); setPage("order"); setOrderPlaced(false); }}>
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── PAGES ── */}
      <div style={{ paddingTop: 64 }}>
        {page === "home" && <HomePage heroLoaded={heroLoaded} addToCart={addToCart} setPage={setPage} scrollTo={scrollTo} setOrderPlaced={setOrderPlaced} />}
        {page === "order" && (
          orderPlaced
            ? <OrderSuccess setPage={setPage} setOrderPlaced={setOrderPlaced} />
            : <OrderPage cart={cart} total={total} addToCart={addToCart} form={form} setForm={setForm} step={checkoutStep} setStep={setCheckoutStep} handleOrder={handleOrder} />
        )}
      </div>

      {toast && <div className="toast"><span>{toast}</span></div>}
    </>
  );
}

function HomePage({ heroLoaded, addToCart, setPage, scrollTo, setOrderPlaced }) {
  return (
    <>
      {/* HERO */}
      <section className="hero-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px 8vw 60px" }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", right: "8%", top: "15%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,160,23,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: "-5%", bottom: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(58,107,53,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div style={{ opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "translateY(0)" : "translateY(40px)", transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)" }}>
            <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 22, color: "var(--gold-light)", marginBottom: 8, letterSpacing: 1 }}>Straight from the orchards of</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(48px, 7vw, 88px)", fontWeight: 300, color: "white", lineHeight: 1.0, marginBottom: 12 }}>
              Ratnagiri<br />
              <span style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Alphonso</span><br />
              <span style={{ fontWeight: 600, fontSize: "0.85em" }}>Mangoes</span>
            </h1>
            <div style={{ width: 80, height: 2, background: "linear-gradient(90deg, var(--gold), transparent)", marginBottom: 24 }} />
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 17, lineHeight: 1.8, maxWidth: 460, marginBottom: 36 }}>
              Hand-selected by <strong style={{ color: "var(--gold-light)" }}>Kunal Dhundhur</strong> — third-generation mango farmer. Each fruit carries the golden legacy of Konkan's finest orchards.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => scrollTo("products")}>Shop Now →</button>
              <button onClick={() => scrollTo("about")} style={{ padding: "14px 28px", background: "transparent", border: "1.5px solid rgba(255,255,255,0.3)", color: "white", borderRadius: 2, cursor: "pointer", fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", transition: "all 0.3s" }}>
                Our Story
              </button>
            </div>
            <div style={{ display: "flex", gap: 36, marginTop: 48, paddingTop: 36, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              {[["500+", "Happy Families"], ["36+", "Years of Legacy"], ["100%", "Pure Ratnagiri"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, color: "var(--gold-light)" }}>{n}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: 1 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mango visual */}
          <div style={{ opacity: heroLoaded ? 1 : 0, transition: "all 1.2s 0.3s", display: "flex", justifyContent: "center", position: "relative" }}>
            <div style={{ width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, rgba(245,200,66,0.3), rgba(232,98,26,0.2), rgba(58,107,53,0.1))", border: "1px solid rgba(212,160,23,0.3)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <div style={{ fontSize: 160, animation: "float 4s ease-in-out infinite", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))" }}>🥭</div>
              {/* Orbiting dots */}
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <div key={i} style={{
                  position: "absolute", width: 8, height: 8, borderRadius: "50%",
                  background: ["var(--gold-light)", "var(--orange-light)", "var(--green-light)", "var(--gold)", "var(--orange)"][i],
                  top: `${50 - 47 * Math.cos(deg * Math.PI / 180)}%`,
                  left: `${50 + 47 * Math.sin(deg * Math.PI / 180)}%`,
                  opacity: 0.8,
                }} />
              ))}
            </div>
            {/* Quality badges */}
            {[{ t: "🏆 GI Tagged", s: { top: -20, left: -30 } }, { t: "🌿 Chemical Free", s: { bottom: 30, left: -50 } }, { t: "✈️ Fresh Delivery", s: { top: 40, right: -60 } }].map(({ t, s }) => (
              <div key={t} style={{ position: "absolute", ...s, background: "rgba(44,26,14,0.9)", border: "1px solid rgba(212,160,23,0.4)", borderRadius: 20, padding: "8px 16px", fontSize: 12, color: "white", whiteSpace: "nowrap", backdropFilter: "blur(10px)", animation: "pulse 3s ease-in-out infinite" }}>
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
          <div style={{ fontSize: 11, color: "white", letterSpacing: 3, textTransform: "uppercase" }}>Scroll</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(180deg, white, transparent)" }} />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{ background: "var(--brown)", padding: "20px 8vw", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 60, justifyContent: "center", flexWrap: "wrap" }}>
          {["🥭 Genuine Hapus from Ratnagiri", "🌿 No Artificial Ripening", "📦 Delivered in 24–48 Hours", "🏆 GI-Certified Produce", "❤️ 500+ Returning Families"].map(t => (
            <span key={t} style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", letterSpacing: 1, whiteSpace: "nowrap" }}>{t}</span>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 8vw", background: "var(--cream)", position: "relative" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: "100%", paddingBottom: "120%", background: "linear-gradient(145deg, #F5C842 0%, #E8621A 50%, #3A6B35 100%)", borderRadius: 4, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                <div style={{ fontSize: 100, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))" }}>🧑‍🌾</div>
                <div style={{ textAlign: "center", color: "white" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 600 }}>Kunal Dhundhur</div>
                  <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.8, marginTop: 4 }}>RATNAGIRI, MAHARASHTRA</div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: -24, right: -24, background: "var(--brown)", padding: "20px 24px", borderRadius: 4 }}>
              <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 28, color: "var(--gold-light)" }}>Since 1987</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", letterSpacing: 2, marginTop: 2 }}>THREE GENERATIONS</div>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 22, color: "var(--orange)", marginBottom: 8 }}>The man behind the magic</div>
            <h2 className="section-title">Meet Kunal<br /><em>Dhundhur</em></h2>
            <div className="divider" />
            <p style={{ fontSize: 16, lineHeight: 2, color: "rgba(44,26,14,0.75)", marginBottom: 20 }}>
              Kunal Dhundhur grew up in the fragrant mango groves of Ratnagiri — a region blessed by the Western Ghats and the Arabian Sea breeze that gives Alphonso mangoes their legendary sweetness.
            </p>
            <p style={{ fontSize: 16, lineHeight: 2, color: "rgba(44,26,14,0.75)", marginBottom: 32 }}>
              For over three decades, Kunal has personally overseen every step — from tree-tending to hand-selection — ensuring that when a mango reaches your home, it carries nothing but the finest quality and genuine flavour that Ratnagiri is famous for worldwide.
            </p>
            <div style={{ display: "flex", gap: 24 }}>
              {[["🌳", "Own Orchards"], ["🤝", "Direct to You"], ["💯", "Zero Compromise"]].map(([e, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{e}</div>
                  <div style={{ fontSize: 12, letterSpacing: 1, color: "var(--brown)", fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" style={{ padding: "100px 8vw", background: "linear-gradient(180deg, #FFF8EE 0%, #FBF5E6 100%)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 22, color: "var(--orange)", marginBottom: 8 }}>Fresh from the grove</div>
            <h2 className="section-title">Choose Your<br /><em>Package</em></h2>
            <div className="divider" style={{ margin: "16px auto" }} />
            <p style={{ fontSize: 15, color: "rgba(44,26,14,0.6)", maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              All packages include free home delivery and are carefully packed to preserve the natural ripening.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
            {products.map((p, i) => (
              <div key={p.id} className="card-hover" style={{
                background: "white", borderRadius: 4, overflow: "hidden",
                border: "1px solid rgba(74,44,10,0.08)",
                animation: `fadeUp 0.6s ${i * 0.15}s both`,
                position: "relative",
              }}>
                {/* Tag */}
                <div style={{ position: "absolute", top: 16, left: 16, background: p.id === 2 ? "var(--green)" : "var(--orange)", color: "white", fontSize: 10, padding: "4px 12px", borderRadius: 20, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600 }}>{p.tag}</div>

                {/* Image area */}
                <div style={{ background: `linear-gradient(135deg, ${["#FDF3DC","#FFF0E6","#F0FAF0"][i]} 0%, ${["#F5E4B0","#FFD9C0","#D4F0D0"][i]} 100%)`, padding: "48px 0 28px", textAlign: "center" }}>
                  <div style={{ fontSize: 80, filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.15))", animation: `float ${3 + i * 0.5}s ease-in-out infinite` }}>{p.emoji}</div>
                  <div style={{ fontSize: 28, marginTop: 4 }}>{p.badge}</div>
                </div>

                <div style={{ padding: "24px 28px 28px" }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, marginBottom: 4, color: "var(--brown)" }}>{p.name}</h3>
                  <div style={{ fontSize: 13, color: "var(--green)", fontWeight: 500, marginBottom: 4 }}>{p.qty}</div>
                  <div style={{ fontSize: 12, color: "rgba(44,26,14,0.5)", marginBottom: 12 }}>Approx. weight: {p.weight}</div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.7, color: "rgba(44,26,14,0.65)", marginBottom: 20, minHeight: 72 }}>{p.desc}</p>

                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
                    <div>
                      <div style={{ fontSize: 11, color: "rgba(44,26,14,0.4)", textDecoration: "line-through" }}>₹{p.mrp}</div>
                      <div style={{ fontSize: 32, fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, color: "var(--orange)", lineHeight: 1 }}>₹{p.price}</div>
                    </div>
                    <div style={{ background: "rgba(58,107,53,0.1)", color: "var(--green)", fontSize: 11, padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>
                      Save ₹{p.mrp - p.price}
                    </div>
                  </div>

                  <button className="btn-primary" style={{ width: "100%", fontSize: 13 }} onClick={() => addToCart(p)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <p style={{ fontSize: 14, color: "rgba(44,26,14,0.5)", lineHeight: 1.8 }}>
              🚚 Free delivery across Maharashtra · 📦 Specially packed to prevent bruising<br />
              🌿 Trees cared for without synthetic pesticides · ☀️ Sun-ripened, never chemically treated
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 8vw", background: "var(--brown)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 22, color: "var(--gold-light)", marginBottom: 8 }}>What our loyal customers say</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, color: "white" }}>Trusted by Thousands</h2>
            <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, var(--gold), var(--orange))", margin: "16px auto 0" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,160,23,0.2)", borderRadius: 4, padding: "32px", backdropFilter: "blur(10px)", animation: `fadeUp 0.6s ${i * 0.15}s both` }}>
                <div style={{ fontSize: 36, color: "var(--gold-light)", fontFamily: "Georgia", lineHeight: 1, marginBottom: 16, opacity: 0.6 }}>"</div>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.85)", marginBottom: 24, fontStyle: "italic" }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold), var(--orange))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "white" }}>{t.initials}</div>
                  <div>
                    <div style={{ color: "white", fontWeight: 500, fontSize: 15 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", letterSpacing: 1 }}>{t.city}</div>
                  </div>
                  <div style={{ marginLeft: "auto" }}><StarRating n={t.stars} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 8vw", background: "linear-gradient(135deg, var(--gold-pale), #FFF0D4)", textAlign: "center" }}>
        <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 28, color: "var(--orange)", marginBottom: 8 }}>Limited season availability</div>
        <h2 className="section-title" style={{ marginBottom: 12 }}>Order Before the Season Ends</h2>
        <p style={{ color: "rgba(44,26,14,0.65)", marginBottom: 32, fontSize: 16, maxWidth: 480, margin: "0 auto 32px" }}>
          Ratnagiri Alphonso season is precious and short. Secure your order today and experience the king of mangoes at its absolute best.
        </p>
        <button className="btn-primary" style={{ fontSize: 16, padding: "18px 48px" }} onClick={() => { window.scrollTo(0,0); }} onClick={() => scrollTo("products")}>
          Order Your Mangoes Now 🥭
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--brown)", padding: "40px 8vw", textAlign: "center" }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>🥭</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "var(--gold-light)", marginBottom: 4 }}>Dhundhur Mangoes</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: 1 }}>Ratnagiri, Maharashtra · Est. 1987</div>
        <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
          © 2025 Dhundhur Mangoes. All rights reserved. · Owned & operated by Kunal Dhundhur
        </div>
      </footer>
    </>
  );
}

function OrderPage({ cart, total, addToCart, form, setForm, step, setStep, handleOrder }) {
  const savings = cart.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", padding: "60px 6vw" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 22, color: "var(--orange)", marginBottom: 4 }}>Secure Your Order</div>
          <h2 className="section-title">Checkout</h2>
          <div className="divider" style={{ margin: "12px auto" }} />
        </div>

        {/* Steps */}
        <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 48 }}>
          {["Select Items", "Delivery Details", "Payment"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: step > i + 1 ? "var(--green)" : step === i + 1 ? "var(--orange)" : "rgba(74,44,10,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: step >= i + 1 ? "white" : "rgba(44,26,14,0.4)", fontSize: 15, fontWeight: 600, transition: "all 0.3s" }}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span style={{ fontSize: 12, color: step === i + 1 ? "var(--orange)" : "rgba(44,26,14,0.4)", letterSpacing: 0.5, fontWeight: step === i + 1 ? 600 : 400, whiteSpace: "nowrap" }}>{s}</span>
              </div>
              {i < 2 && <div style={{ width: 80, height: 1, background: step > i + 1 ? "var(--green)" : "rgba(74,44,10,0.15)", margin: "0 8px", marginBottom: 24, transition: "background 0.3s" }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 32, alignItems: "start" }}>
          {/* Left */}
          <div>
            {step === 1 && (
              <div style={{ background: "white", borderRadius: 4, padding: 32, border: "1px solid rgba(74,44,10,0.08)" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 24 }}>Select Your Mangoes</h3>
                {products.map(p => (
                  <div key={p.id} style={{ display: "flex", gap: 20, padding: "20px 0", borderBottom: "1px solid rgba(74,44,10,0.06)" }}>
                    <div style={{ fontSize: 48, background: "#FFF8EE", width: 80, height: 80, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4, flexShrink: 0 }}>{p.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 2 }}>{p.name}</div>
                      <div style={{ fontSize: 13, color: "var(--green)", marginBottom: 4 }}>{p.qty}</div>
                      <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                        <span style={{ fontSize: 22, fontWeight: 700, color: "var(--orange)", fontFamily: "'Cormorant Garamond', serif" }}>₹{p.price}</span>
                        <span style={{ fontSize: 13, color: "rgba(44,26,14,0.4)", textDecoration: "line-through" }}>₹{p.mrp}</span>
                      </div>
                    </div>
                    <button className="btn-primary" style={{ alignSelf: "center", padding: "10px 20px", fontSize: 12 }} onClick={() => addToCart(p)}>+ Add</button>
                  </div>
                ))}
                {cart.length > 0 && (
                  <button className="btn-primary" style={{ marginTop: 24, width: "100%" }} onClick={() => setStep(2)}>Continue to Delivery →</button>
                )}
              </div>
            )}

            {step === 2 && (
              <div style={{ background: "white", borderRadius: 4, padding: 32, border: "1px solid rgba(74,44,10,0.08)" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 24 }}>Delivery Details</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>FULL NAME *</label>
                    <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Rahul Sharma" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>PHONE *</label>
                    <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>EMAIL ADDRESS</label>
                  <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="rahul@example.com" />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>DELIVERY ADDRESS *</label>
                  <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="House/Flat No., Street, Area" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
                  <div>
                    <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>CITY *</label>
                    <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} placeholder="Mumbai" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>PIN CODE *</label>
                    <input value={form.pin} onChange={e => setForm(f => ({ ...f, pin: e.target.value }))} placeholder="400001" />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button onClick={() => setStep(1)} style={{ flex: 1, padding: "14px", background: "white", border: "1.5px solid rgba(74,44,10,0.2)", borderRadius: 2, cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>← Back</button>
                  <button className="btn-primary" style={{ flex: 2 }} onClick={() => { if (form.name && form.phone && form.address && form.city && form.pin) setStep(3); }}>Continue to Payment →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ background: "white", borderRadius: 4, padding: 32, border: "1px solid rgba(74,44,10,0.08)" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 24 }}>Payment</h3>

                {/* Payment method tabs */}
                <div style={{ display: "flex", gap: 0, marginBottom: 28, border: "1.5px solid rgba(74,44,10,0.15)", borderRadius: 4, overflow: "hidden" }}>
                  {[["upi", "📱 UPI"], ["card", "💳 Card"], ["cod", "💰 Cash on Delivery"]].map(([v, l]) => (
                    <button key={v} onClick={() => setForm(f => ({ ...f, payment: v }))} style={{ flex: 1, padding: "12px", background: form.payment === v ? "var(--brown)" : "white", color: form.payment === v ? "white" : "rgba(44,26,14,0.7)", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: form.payment === v ? 600 : 400, transition: "all 0.2s", borderRight: "1px solid rgba(74,44,10,0.1)" }}>
                      {l}
                    </button>
                  ))}
                </div>

                {form.payment === "upi" && (
                  <div>
                    <div style={{ background: "linear-gradient(135deg, #FFF8EE, #FFF0E0)", border: "2px dashed rgba(212,160,23,0.4)", borderRadius: 8, padding: 24, textAlign: "center", marginBottom: 20 }}>
                      <div style={{ fontSize: 48, marginBottom: 8 }}>📱</div>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, marginBottom: 4 }}>UPI Payment</div>
                      <div style={{ fontSize: 13, color: "rgba(44,26,14,0.6)", marginBottom: 12 }}>Pay via any UPI app</div>
                      <div style={{ background: "white", border: "1px solid rgba(74,44,10,0.1)", borderRadius: 4, padding: "10px 16px", display: "inline-block", fontSize: 16, fontWeight: 600, color: "var(--orange)", letterSpacing: 1 }}>kunal.dhundhur@upi</div>
                    </div>
                    <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>ENTER YOUR UPI ID</label>
                    <input value={form.upi} onChange={e => setForm(f => ({ ...f, upi: e.target.value }))} placeholder="yourname@paytm / @gpay / @phonepe" />
                  </div>
                )}
                {form.payment === "card" && (
                  <div style={{ display: "grid", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>CARD NUMBER</label>
                      <input value={form.card} onChange={e => setForm(f => ({ ...f, card: e.target.value }))} placeholder="1234 5678 9012 3456" maxLength={19} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div>
                        <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>EXPIRY</label>
                        <input value={form.expiry} onChange={e => setForm(f => ({ ...f, expiry: e.target.value }))} placeholder="MM / YY" maxLength={7} />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, letterSpacing: 1, color: "rgba(44,26,14,0.5)", display: "block", marginBottom: 6 }}>CVV</label>
                        <input value={form.cvv} onChange={e => setForm(f => ({ ...f, cvv: e.target.value }))} placeholder="•••" maxLength={3} type="password" />
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12, color: "rgba(44,26,14,0.5)" }}>
                      <span>🔒</span><span>256-bit SSL encrypted · Your data is safe</span>
                    </div>
                  </div>
                )}
                {form.payment === "cod" && (
                  <div style={{ background: "#F0FAF0", border: "1px solid rgba(58,107,53,0.2)", borderRadius: 8, padding: 24, textAlign: "center" }}>
                    <div style={{ fontSize: 40, marginBottom: 8 }}>💰</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, marginBottom: 4, color: "var(--green)" }}>Cash on Delivery</div>
                    <p style={{ fontSize: 14, color: "rgba(44,26,14,0.65)", lineHeight: 1.7 }}>Pay with cash when your mangoes arrive at your doorstep. A small COD fee of ₹30 applies.</p>
                  </div>
                )}

                <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                  <button onClick={() => setStep(2)} style={{ flex: 1, padding: "14px", background: "white", border: "1.5px solid rgba(74,44,10,0.2)", borderRadius: 2, cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>← Back</button>
                  <button className="btn-primary" style={{ flex: 2, fontSize: 15 }} onClick={handleOrder}>
                    🥭 Place Order · ₹{total.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div style={{ background: "white", borderRadius: 4, padding: 28, border: "1px solid rgba(74,44,10,0.08)", position: "sticky", top: 84 }}>
            <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, marginBottom: 20, borderBottom: "1px solid rgba(74,44,10,0.08)", paddingBottom: 16 }}>Order Summary</h4>
            {cart.length === 0 ? (
              <div style={{ textAlign: "center", padding: "20px 0", opacity: 0.4, fontSize: 14 }}>No items yet</div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
                    <div>
                      <div style={{ fontWeight: 500, maxWidth: 160, lineHeight: 1.4 }}>{item.name}</div>
                      <div style={{ color: "rgba(44,26,14,0.45)", fontSize: 12, marginTop: 2 }}>× {item.qty}</div>
                    </div>
                    <span style={{ fontWeight: 600 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid rgba(74,44,10,0.08)", marginTop: 16, paddingTop: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "rgba(44,26,14,0.5)", marginBottom: 6 }}>
                    <span>Subtotal</span><span>₹{total.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--green)", marginBottom: 6 }}>
                    <span>You save</span><span>−₹{savings.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "rgba(44,26,14,0.5)", marginBottom: 16 }}>
                    <span>Delivery</span><span style={{ color: "var(--green)", fontWeight: 600 }}>FREE</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: 700 }}>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>Total</span>
                    <span style={{ color: "var(--orange)" }}>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </>
            )}
            <div style={{ marginTop: 20, padding: "14px", background: "#F0FAF0", borderRadius: 4, fontSize: 12, color: "var(--green)", lineHeight: 1.6 }}>
              🌿 All mangoes guaranteed to be genuine Ratnagiri Hapus. Fresh delivery within 24–48 hours.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderSuccess({ setPage, setOrderPlaced }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 6vw" }}>
      <div style={{ textAlign: "center", maxWidth: 560, animation: "fadeUp 0.8s ease" }}>
        <div style={{ fontSize: 96, marginBottom: 20, animation: "float 3s ease-in-out infinite" }}>🥭</div>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold), var(--orange))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 24px" }}>✓</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 300, color: "var(--brown)", marginBottom: 12 }}>Order Placed!</h2>
        <p style={{ fontSize: 17, color: "rgba(44,26,14,0.65)", lineHeight: 1.8, marginBottom: 8 }}>
          Thank you for ordering from <strong>Dhundhur Mangoes</strong>. Kunal will personally ensure your Ratnagiri Alphonso mangoes are packed with love and care.
        </p>
        <p style={{ fontSize: 15, color: "rgba(44,26,14,0.5)", marginBottom: 36 }}>🚚 Delivery within 24–48 hours · You'll receive a confirmation call from Kunal</p>
        <button className="btn-primary" onClick={() => { setPage("home"); setOrderPlaced(false); }}>← Back to Home</button>
      </div>
    </div>
  );
}
