
import { useState, useEffect } from "react";

const FONT_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&family=Pinyon+Script&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --gold: #D4A017; --gold-light: #F5C842; --gold-pale: #FDF3DC;
    --orange: #E8621A; --orange-light: #F4844A;
    --green: #3A6B35; --green-light: #5A9E52;
    --cream: #FBF5E6; --brown: #4A2C0A; --text: #2C1A0E;
  }
  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--text); overflow-x: hidden; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
  @keyframes float { 0%,100% { transform:translateY(0px) rotate(-3deg); } 50% { transform:translateY(-16px) rotate(3deg); } }
  @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.04); } }
  @keyframes slideIn { from { transform:translateX(100%); opacity:0; } to { transform:translateX(0); opacity:1; } }
  @keyframes toastIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  .btn-gold {
    background: linear-gradient(135deg, #D4A017, #E8621A);
    color: white; border: none; padding: 13px 28px;
    font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
    letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer;
    border-radius: 2px; transition: all 0.3s; position: relative; overflow: hidden;
  }
  .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(212,160,23,0.45); }
  .card-lift { transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s; }
  .card-lift:hover { transform: translateY(-7px); box-shadow: 0 18px 50px rgba(74,44,10,0.18); }
  input, select { width:100%; padding:11px 14px; border:1.5px solid rgba(74,44,10,0.2); border-radius:4px; font-family:'DM Sans',sans-serif; font-size:14px; background:white; color:var(--text); outline:none; transition:border-color 0.2s; }
  input:focus, select:focus { border-color: var(--gold); }
`;

const products = [
  { id:1, name:"The Connoisseur's Dozen", qty:"1 Dozen (12 Mangoes)", weight:"~1.2–1.5 kg", price:699, mrp:899, tag:"Most Popular", desc:"Handpicked A+ grade Alphonso mangoes. Perfect aroma, fibre-free pulp, and the iconic Ratnagiri sweetness.", emoji:"🥭", color:["#FDF3DC","#F5E4B0"], badge:"🌟", savings:200 },
  { id:2, name:"The Royal Double Dozen", qty:"2 Dozen (24 Mangoes)", weight:"~2.5–3 kg", price:1299, mrp:1699, tag:"Best Value", desc:"Double the joy for families and gifting. Share the king of mangoes with everyone you love.", emoji:"🥭", color:["#FFF0E6","#FFD9C0"], badge:"👑", savings:400 },
  { id:3, name:"Premium Half Dozen", qty:"½ Dozen (6 Mangoes)", weight:"~600–750 g", price:399, mrp:499, tag:"Try First", desc:"New to Ratnagiri Hapus? Start here. Solo indulgence or a premium treat for two.", emoji:"🥭", color:["#F0FAF0","#D4F0D0"], badge:"✨", savings:100 },
];

const testimonials = [
  { name:"Priya Sharma", city:"Mumbai", text:"Kunal's mangoes fill the kitchen with aroma — pure Ratnagiri magic unlike anything from the market!", ini:"PS" },
  { name:"Rahul Mehta", city:"Pune", text:"4 years of ordering every season. Consistent quality and that unmistakable Alphonso taste.", ini:"RM" },
  { name:"Anita Joshi", city:"Bangalore", text:"Gifted these to my parents. They called it the best gift ever — perfectly ripe and absolutely divine.", ini:"AJ" },
  { name:"Deepak Naik", city:"Thane", text:"No fibres, zero sourness, just golden sweetness. Exactly what a Hapus should be!", ini:"DN" },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [orderDone, setOrderDone] = useState(false);
  const [checkStep, setCheckStep] = useState(1);
  const [form, setForm] = useState({ name:"", phone:"", email:"", address:"", city:"", pin:"", payment:"upi", upi:"", card:"", expiry:"", cvv:"" });
  const [section, setSection] = useState("home");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  const addToCart = (p) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id);
      return ex ? prev.map(i => i.id === p.id ? {...i, qty: i.qty+1} : i) : [...prev, {...p, qty:1}];
    });
    showToast(`✓ Added to cart`);
  };

  const updQty = (id, d) => setCart(prev => prev.map(i => i.id === id ? {...i, qty: Math.max(0, i.qty+d)} : i).filter(i => i.qty > 0));
  const total = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const count = cart.reduce((s,i) => s + i.qty, 0);

  const goSection = (id) => {
    setPage("home");
    setSection(id);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior:"smooth" });
    }, 60);
  };

  const placeOrder = () => { setOrderDone(true); setCart([]); setCheckStep(1); };

  return (
    <div style={{ fontFamily:"'DM Sans',sans-serif", background:"var(--cream)", minHeight:"100vh", position:"relative" }}>
      <style>{FONT_STYLE}</style>

      {/* NAV */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(44,26,14,0.97)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(212,160,23,0.2)", padding:"0 5%", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <button onClick={() => { setPage("home"); setOrderDone(false); }} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:9 }}>
          <span style={{ fontSize:22 }}>🥭</span>
          <div style={{ textAlign:"left" }}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontWeight:600, color:"#F5C842", lineHeight:1.2 }}>Dhundhur Mangoes</div>
            <div style={{ fontSize:8, color:"rgba(245,200,66,0.55)", letterSpacing:2.5, textTransform:"uppercase" }}>Ratnagiri · Est. 1987</div>
          </div>
        </button>
        <div style={{ display:"flex", gap:24, alignItems:"center" }}>
          {[["About","about"],["Mangoes","products"]].map(([l,id]) => (
            <button key={id} onClick={() => goSection(id)} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.8)", fontSize:12, letterSpacing:2, textTransform:"uppercase", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500, transition:"color 0.2s" }}>{l}</button>
          ))}
          <button onClick={() => { setPage("order"); setOrderDone(false); }} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.8)", fontSize:12, letterSpacing:2, textTransform:"uppercase", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500 }}>Order</button>
          <button onClick={() => setDrawerOpen(true)} style={{ background:"rgba(212,160,23,0.15)", border:"1px solid rgba(212,160,23,0.35)", borderRadius:3, padding:"7px 14px", cursor:"pointer", color:"#F5C842", fontSize:12, fontFamily:"'DM Sans',sans-serif", display:"flex", alignItems:"center", gap:7 }}>
            🛒 {count > 0 ? <span style={{ background:"var(--orange)", borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:"white", fontWeight:700 }}>{count}</span> : null}
            {count === 0 ? "Cart" : `₹${total.toLocaleString()}`}
          </button>
        </div>
      </nav>

      {/* CART DRAWER */}
      {drawerOpen && (
        <div style={{ position:"fixed", inset:0, zIndex:500 }}>
          <div onClick={() => setDrawerOpen(false)} style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.55)", backdropFilter:"blur(4px)" }} />
          <div style={{ position:"absolute", right:0, top:0, bottom:0, width:360, background:"var(--cream)", boxShadow:"-16px 0 50px rgba(0,0,0,0.25)", display:"flex", flexDirection:"column", animation:"slideIn 0.28s ease" }}>
            <div style={{ padding:"22px 24px", borderBottom:"1px solid rgba(74,44,10,0.1)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, fontWeight:300 }}>Your Cart</span>
              <button onClick={() => setDrawerOpen(false)} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer", opacity:0.4, color:"var(--brown)" }}>×</button>
            </div>
            <div style={{ flex:1, overflowY:"auto", padding:"18px 24px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign:"center", padding:"50px 0", opacity:0.35 }}>
                  <div style={{ fontSize:44 }}>🥭</div>
                  <div style={{ marginTop:10, fontSize:13 }}>Cart is empty</div>
                </div>
              ) : cart.map(item => (
                <div key={item.id} style={{ borderBottom:"1px solid rgba(74,44,10,0.07)", paddingBottom:18, marginBottom:18 }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <div style={{ fontWeight:500, fontSize:14, maxWidth:200, lineHeight:1.4 }}>{item.name}</div>
                    <button onClick={() => setCart(c => c.filter(i => i.id !== item.id))} style={{ background:"none", border:"none", cursor:"pointer", opacity:0.35, fontSize:18 }}>×</button>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:10 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <button onClick={() => updQty(item.id,-1)} style={{ width:26, height:26, borderRadius:"50%", border:"1.5px solid rgba(74,44,10,0.2)", background:"white", cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center" }}>−</button>
                      <span style={{ fontWeight:600, fontSize:14, minWidth:18, textAlign:"center" }}>{item.qty}</span>
                      <button onClick={() => updQty(item.id,1)} style={{ width:26, height:26, borderRadius:"50%", border:"1.5px solid rgba(74,44,10,0.2)", background:"white", cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center" }}>+</button>
                    </div>
                    <span style={{ fontWeight:700, color:"var(--orange)", fontSize:16 }}>₹{(item.price*item.qty).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div style={{ padding:"18px 24px", borderTop:"2px solid rgba(74,44,10,0.1)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                  <span style={{ fontWeight:500 }}>Total</span>
                  <span style={{ fontSize:22, fontWeight:700, color:"var(--orange)", fontFamily:"'Cormorant Garamond',serif" }}>₹{total.toLocaleString()}</span>
                </div>
                <button className="btn-gold" style={{ width:"100%" }} onClick={() => { setDrawerOpen(false); setPage("order"); setOrderDone(false); }}>Checkout →</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PAGES */}
      {page === "home" && <HomePage addToCart={addToCart} goSection={goSection} setPage={setPage} setOrderDone={setOrderDone} />}
      {page === "order" && (orderDone ? <SuccessPage setPage={setPage} setOrderDone={setOrderDone} /> : <OrderPage cart={cart} total={total} addToCart={addToCart} form={form} setForm={setForm} step={checkStep} setStep={setCheckStep} onOrder={placeOrder} />)}

      {toast && (
        <div style={{ position:"fixed", bottom:24, right:24, background:"var(--brown)", color:"white", padding:"12px 20px", borderRadius:4, fontSize:14, zIndex:999, animation:"toastIn 0.3s ease", boxShadow:"0 8px 28px rgba(0,0,0,0.3)", display:"flex", alignItems:"center", gap:8 }}>
          {toast}
        </div>
      )}
    </div>
  );
}

function HomePage({ addToCart, goSection, setPage, setOrderDone }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 80); }, []);

  return (
    <>
      {/* HERO */}
      <section style={{ background:"linear-gradient(135deg, #2C1A0E 0%, #4A2C0A 35%, #7A4010 65%, #3A6B35 100%)", minHeight:"92vh", display:"flex", alignItems:"center", padding:"60px 6%", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"5%", top:"10%", width:380, height:380, borderRadius:"50%", background:"radial-gradient(circle, rgba(212,160,23,0.2) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", left:"-3%", bottom:"8%", width:240, height:240, borderRadius:"50%", background:"radial-gradient(circle, rgba(58,107,53,0.2) 0%, transparent 70%)", pointerEvents:"none" }} />

        <div style={{ maxWidth:1100, margin:"0 auto", width:"100%", display:"grid", gridTemplateColumns:"1fr 1fr", gap:50, alignItems:"center", position:"relative" }}>
          <div style={{ opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(40px)", transition:"all 1s cubic-bezier(0.16,1,0.3,1)" }}>
            <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:20, color:"#F5C842", marginBottom:6 }}>Straight from the orchards of</div>
            <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(44px,7vw,80px)", fontWeight:300, color:"white", lineHeight:1.0, marginBottom:10 }}>
              Ratnagiri<br />
              <em style={{ color:"#F5C842" }}>Alphonso</em><br />
              <strong style={{ fontWeight:600, fontSize:"0.88em" }}>Mangoes</strong>
            </h1>
            <div style={{ width:70, height:2, background:"linear-gradient(90deg,var(--gold),transparent)", marginBottom:20 }} />
            <p style={{ color:"rgba(255,255,255,0.72)", fontSize:16, lineHeight:1.85, maxWidth:440, marginBottom:30 }}>
              Hand-selected by <strong style={{ color:"#F5C842" }}>Kunal Dhundhur</strong> — third-generation mango farmer. Each fruit carries the golden legacy of Konkan's finest orchards.
            </p>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:40 }}>
              <button className="btn-gold" onClick={() => goSection("products")}>Shop Now →</button>
              <button onClick={() => goSection("about")} style={{ padding:"13px 26px", background:"transparent", border:"1.5px solid rgba(255,255,255,0.28)", color:"white", borderRadius:2, cursor:"pointer", fontSize:12, letterSpacing:1.5, textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", transition:"all 0.3s" }}>Our Story</button>
            </div>
            <div style={{ display:"flex", gap:32, paddingTop:28, borderTop:"1px solid rgba(255,255,255,0.1)" }}>
              {[["500+","Happy Families"],["36+","Years Legacy"],["100%","Pure Ratnagiri"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:30, fontWeight:600, color:"#F5C842", lineHeight:1 }}>{n}</div>
                  <div style={{ fontSize:11, color:"rgba(255,255,255,0.45)", letterSpacing:0.8, marginTop:3 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ opacity:vis?1:0, transition:"all 1.1s 0.25s", display:"flex", justifyContent:"center", position:"relative" }}>
            <div style={{ width:320, height:320, borderRadius:"50%", background:"radial-gradient(circle at 35% 35%, rgba(245,200,66,0.25), rgba(232,98,26,0.15), rgba(58,107,53,0.1))", border:"1px solid rgba(212,160,23,0.28)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ fontSize:140, animation:"float 4s ease-in-out infinite", filter:"drop-shadow(0 16px 32px rgba(0,0,0,0.4))" }}>🥭</div>
            </div>
            {[{ t:"🏆 GI Tagged", s:{top:-16,left:-20}}, { t:"🌿 Chemical Free", s:{bottom:24,left:-44}}, { t:"✈️ Fresh Delivery", s:{top:36,right:-52}}].map(({ t,s }) => (
              <div key={t} style={{ position:"absolute", ...s, background:"rgba(44,26,14,0.92)", border:"1px solid rgba(212,160,23,0.35)", borderRadius:20, padding:"7px 14px", fontSize:11, color:"white", whiteSpace:"nowrap", backdropFilter:"blur(8px)", animation:"pulse 3s ease-in-out infinite" }}>{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div style={{ background:"var(--brown)", padding:"16px 5%", display:"flex", gap:48, justifyContent:"center", flexWrap:"wrap", overflow:"hidden" }}>
        {["🥭 Genuine Hapus from Ratnagiri","🌿 No Artificial Ripening","📦 Delivery in 24–48 hrs","🏆 GI-Certified","❤️ 500+ Returning Families"].map(t => (
          <span key={t} style={{ fontSize:12, color:"rgba(255,255,255,0.78)", letterSpacing:0.8, whiteSpace:"nowrap" }}>{t}</span>
        ))}
      </div>

      {/* ABOUT */}
      <section id="about" style={{ padding:"80px 6%", background:"var(--cream)" }}>
        <div style={{ maxWidth:1050, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1.2fr", gap:64, alignItems:"center" }}>
          <div style={{ position:"relative" }}>
            <div style={{ paddingBottom:"115%", background:"linear-gradient(145deg,#F5C842 0%,#E8621A 50%,#3A6B35 100%)", borderRadius:4, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:10 }}>
                <div style={{ fontSize:90, filter:"drop-shadow(0 8px 16px rgba(0,0,0,0.3))" }}>🧑‍🌾</div>
                <div style={{ textAlign:"center", color:"white" }}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, fontWeight:600 }}>Kunal Dhundhur</div>
                  <div style={{ fontSize:11, letterSpacing:2, opacity:0.8, marginTop:2 }}>RATNAGIRI, MAHARASHTRA</div>
                </div>
              </div>
            </div>
            <div style={{ position:"absolute", bottom:-20, right:-20, background:"var(--brown)", padding:"16px 20px", borderRadius:4 }}>
              <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:26, color:"#F5C842" }}>Since 1987</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.55)", letterSpacing:2, marginTop:2 }}>THREE GENERATIONS</div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:20, color:"var(--orange)", marginBottom:6 }}>The man behind the magic</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(34px,5vw,58px)", fontWeight:300, lineHeight:1.1, color:"var(--brown)", marginBottom:10 }}>Meet Kunal<br /><em>Dhundhur</em></h2>
            <div style={{ width:52, height:2, background:"linear-gradient(90deg,var(--gold),var(--orange))", marginBottom:20 }} />
            <p style={{ fontSize:15.5, lineHeight:1.95, color:"rgba(44,26,14,0.72)", marginBottom:16 }}>Kunal Dhundhur grew up in the fragrant mango groves of Ratnagiri — a region blessed by the Western Ghats and the Arabian Sea breeze that gives Alphonso mangoes their legendary sweetness.</p>
            <p style={{ fontSize:15.5, lineHeight:1.95, color:"rgba(44,26,14,0.72)", marginBottom:28 }}>For over three decades, Kunal has personally overseen every step — from tree-tending to hand-selection — ensuring each mango carries nothing but the finest quality and genuine flavour that Ratnagiri is famous for worldwide.</p>
            <div style={{ display:"flex", gap:28 }}>
              {[["🌳","Own Orchards"],["🤝","Direct to You"],["💯","Zero Compromise"]].map(([e,l]) => (
                <div key={l} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:26, marginBottom:5 }}>{e}</div>
                  <div style={{ fontSize:11, letterSpacing:1, color:"var(--brown)", fontWeight:500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" style={{ padding:"80px 6%", background:"linear-gradient(180deg,#FFF8EE 0%,#FBF5E6 100%)" }}>
        <div style={{ maxWidth:1050, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:20, color:"var(--orange)", marginBottom:6 }}>Fresh from the grove</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(34px,5vw,58px)", fontWeight:300, color:"var(--brown)", marginBottom:10 }}>Choose Your <em>Package</em></h2>
            <div style={{ width:52, height:2, background:"linear-gradient(90deg,var(--gold),var(--orange))", margin:"0 auto 14px" }} />
            <p style={{ fontSize:14, color:"rgba(44,26,14,0.55)", maxWidth:460, margin:"0 auto", lineHeight:1.8 }}>All packages include free home delivery, carefully packed to preserve natural ripening.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            {products.map((p,i) => (
              <div key={p.id} className="card-lift" style={{ background:"white", borderRadius:4, border:"1px solid rgba(74,44,10,0.07)", overflow:"hidden", animation:`fadeUp 0.55s ${i*0.13}s both`, position:"relative" }}>
                <div style={{ position:"absolute", top:14, left:14, background:p.id===2?"var(--green)":"var(--orange)", color:"white", fontSize:9, padding:"3px 10px", borderRadius:20, letterSpacing:1, textTransform:"uppercase", fontWeight:700 }}>{p.tag}</div>
                <div style={{ background:`linear-gradient(135deg, ${p.color[0]}, ${p.color[1]})`, padding:"40px 0 22px", textAlign:"center" }}>
                  <div style={{ fontSize:72, filter:"drop-shadow(0 6px 12px rgba(0,0,0,0.12))", animation:`float ${3+i*0.4}s ease-in-out infinite` }}>{p.emoji}</div>
                  <div style={{ fontSize:24, marginTop:2 }}>{p.badge}</div>
                </div>
                <div style={{ padding:"20px 24px 24px" }}>
                  <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:600, marginBottom:3, color:"var(--brown)" }}>{p.name}</h3>
                  <div style={{ fontSize:12, color:"var(--green)", fontWeight:500, marginBottom:2 }}>{p.qty}</div>
                  <div style={{ fontSize:11, color:"rgba(44,26,14,0.42)", marginBottom:10 }}>Approx. {p.weight}</div>
                  <p style={{ fontSize:13, lineHeight:1.65, color:"rgba(44,26,14,0.62)", marginBottom:16, minHeight:62 }}>{p.desc}</p>
                  <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:16 }}>
                    <div>
                      <div style={{ fontSize:10, color:"rgba(44,26,14,0.35)", textDecoration:"line-through" }}>₹{p.mrp}</div>
                      <div style={{ fontSize:30, fontFamily:"'Cormorant Garamond',serif", fontWeight:700, color:"var(--orange)", lineHeight:1 }}>₹{p.price}</div>
                    </div>
                    <div style={{ background:"rgba(58,107,53,0.1)", color:"var(--green)", fontSize:10, padding:"3px 8px", borderRadius:20, fontWeight:600 }}>Save ₹{p.savings}</div>
                  </div>
                  <button className="btn-gold" style={{ width:"100%", padding:"11px", fontSize:12 }} onClick={() => addToCart(p)}>+ Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign:"center", fontSize:13, color:"rgba(44,26,14,0.45)", marginTop:36, lineHeight:1.9 }}>
            🚚 Free delivery across Maharashtra · 📦 Specially packed against bruising<br />🌿 No synthetic pesticides · ☀️ Sun-ripened, never chemically treated
          </p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding:"80px 6%", background:"var(--brown)", position:"relative", overflow:"hidden" }}>
        <div style={{ maxWidth:1050, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:20, color:"#F5C842", marginBottom:6 }}>What our customers say</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,5vw,56px)", fontWeight:300, color:"white" }}>Trusted by Thousands</h2>
            <div style={{ width:52, height:2, background:"linear-gradient(90deg,var(--gold),var(--orange))", margin:"12px auto 0" }} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }}>
            {testimonials.map((t,i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(212,160,23,0.18)", borderRadius:4, padding:"26px 28px", animation:`fadeUp 0.55s ${i*0.12}s both` }}>
                <div style={{ fontSize:32, color:"#F5C842", fontFamily:"Georgia", lineHeight:1, marginBottom:12, opacity:0.55 }}>"</div>
                <p style={{ fontSize:15, lineHeight:1.8, color:"rgba(255,255,255,0.82)", marginBottom:20, fontStyle:"italic" }}>{t.text}</p>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:"linear-gradient(135deg,var(--gold),var(--orange))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"white", flexShrink:0 }}>{t.ini}</div>
                  <div>
                    <div style={{ color:"white", fontWeight:500, fontSize:14 }}>{t.name}</div>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,0.38)", letterSpacing:0.8 }}>{t.city}</div>
                  </div>
                  <div style={{ marginLeft:"auto", color:"#F5C842", fontSize:14 }}>★★★★★</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{ padding:"64px 6%", background:"linear-gradient(135deg,#FDF3DC,#FFF0D4)", textAlign:"center" }}>
        <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:24, color:"var(--orange)", marginBottom:6 }}>Limited season availability</div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(30px,5vw,52px)", fontWeight:300, color:"var(--brown)", marginBottom:10 }}>Order Before the Season Ends</h2>
        <p style={{ color:"rgba(44,26,14,0.6)", fontSize:15, maxWidth:440, margin:"0 auto 28px", lineHeight:1.75 }}>Ratnagiri Alphonso season is precious and short. Secure your order and taste the king of mangoes at its absolute best.</p>
        <button className="btn-gold" style={{ padding:"15px 44px", fontSize:14 }} onClick={() => goSection("products")}>Order Your Mangoes 🥭</button>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"var(--brown)", padding:"36px 5%", textAlign:"center" }}>
        <div style={{ fontSize:22, marginBottom:6 }}>🥭</div>
        <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, color:"#F5C842", marginBottom:3 }}>Dhundhur Mangoes</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.38)", letterSpacing:1, marginBottom:20 }}>Ratnagiri, Maharashtra · Est. 1987</div>
        <div style={{ paddingTop:20, borderTop:"1px solid rgba(255,255,255,0.08)", fontSize:12, color:"rgba(255,255,255,0.28)" }}>
          © 2025 Dhundhur Mangoes. Owned & operated by Kunal Dhundhur.
        </div>
      </footer>
    </>
  );
}

function OrderPage({ cart, total, addToCart, form, setForm, step, setStep, onOrder }) {
  const savings = cart.reduce((s,i) => s + (i.mrp - i.price)*i.qty, 0);
  const valid2 = form.name && form.phone && form.address && form.city && form.pin;

  return (
    <div style={{ minHeight:"100vh", background:"var(--cream)", padding:"50px 5% 80px" }}>
      <div style={{ maxWidth:1050, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <div style={{ fontFamily:"'Pinyon Script',cursive", fontSize:20, color:"var(--orange)", marginBottom:4 }}>Secure Your Order</div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,5vw,52px)", fontWeight:300, color:"var(--brown)" }}>Checkout</h2>
          <div style={{ width:52, height:2, background:"linear-gradient(90deg,var(--gold),var(--orange))", margin:"10px auto 0" }} />
        </div>

        {/* Steps */}
        <div style={{ display:"flex", justifyContent:"center", alignItems:"flex-start", gap:0, marginBottom:40 }}>
          {["Select Items","Delivery","Payment"].map((s,i) => (
            <div key={s} style={{ display:"flex", alignItems:"flex-start" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                <div style={{ width:34, height:34, borderRadius:"50%", background:step>i+1?"var(--green)":step===i+1?"var(--orange)":"rgba(74,44,10,0.1)", display:"flex", alignItems:"center", justifyContent:"center", color:step>=i+1?"white":"rgba(44,26,14,0.35)", fontSize:14, fontWeight:700, transition:"all 0.3s" }}>
                  {step>i+1?"✓":i+1}
                </div>
                <span style={{ fontSize:11, color:step===i+1?"var(--orange)":"rgba(44,26,14,0.38)", letterSpacing:0.5, fontWeight:step===i+1?600:400, whiteSpace:"nowrap" }}>{s}</span>
              </div>
              {i<2 && <div style={{ width:70, height:1, background:step>i+1?"var(--green)":"rgba(74,44,10,0.12)", margin:"17px 6px 0", transition:"background 0.3s" }} />}
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:28, alignItems:"start" }}>
          {/* Main */}
          <div style={{ background:"white", borderRadius:4, padding:"28px 30px", border:"1px solid rgba(74,44,10,0.08)" }}>
            {step===1 && <>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, marginBottom:22 }}>Select Your Mangoes</h3>
              {products.map(p => (
                <div key={p.id} style={{ display:"flex", gap:16, padding:"16px 0", borderBottom:"1px solid rgba(74,44,10,0.06)" }}>
                  <div style={{ fontSize:44, width:68, height:68, background:"#FFF8EE", display:"flex", alignItems:"center", justifyContent:"center", borderRadius:4, flexShrink:0 }}>{p.emoji}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:15 }}>{p.name}</div>
                    <div style={{ fontSize:12, color:"var(--green)", marginBottom:3 }}>{p.qty}</div>
                    <div style={{ display:"flex", gap:7, alignItems:"baseline" }}>
                      <span style={{ fontSize:22, fontWeight:700, color:"var(--orange)", fontFamily:"'Cormorant Garamond',serif" }}>₹{p.price}</span>
                      <span style={{ fontSize:12, color:"rgba(44,26,14,0.35)", textDecoration:"line-through" }}>₹{p.mrp}</span>
                    </div>
                  </div>
                  <button className="btn-gold" style={{ alignSelf:"center", padding:"9px 18px", fontSize:11 }} onClick={() => addToCart(p)}>+ Add</button>
                </div>
              ))}
              {cart.length > 0 && <button className="btn-gold" style={{ marginTop:22, width:"100%" }} onClick={() => setStep(2)}>Continue →</button>}
            </>}

            {step===2 && <>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, marginBottom:22 }}>Delivery Details</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
                {[["FULL NAME *","name","Rahul Sharma"],["PHONE *","phone","+91 98765 43210"]].map(([l,k,ph]) => (
                  <div key={k}>
                    <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>{l}</label>
                    <input value={form[k]} onChange={e => setForm(f => ({...f,[k]:e.target.value}))} placeholder={ph} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>EMAIL</label>
                <input value={form.email} onChange={e => setForm(f => ({...f,email:e.target.value}))} placeholder="your@email.com" />
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>DELIVERY ADDRESS *</label>
                <input value={form.address} onChange={e => setForm(f => ({...f,address:e.target.value}))} placeholder="House/Flat No., Street, Area" />
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:24 }}>
                {[["CITY *","city","Mumbai"],["PIN CODE *","pin","400001"]].map(([l,k,ph]) => (
                  <div key={k}>
                    <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>{l}</label>
                    <input value={form[k]} onChange={e => setForm(f => ({...f,[k]:e.target.value}))} placeholder={ph} />
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <button onClick={() => setStep(1)} style={{ flex:1, padding:"13px", background:"white", border:"1.5px solid rgba(74,44,10,0.18)", borderRadius:2, cursor:"pointer", fontSize:13, fontFamily:"'DM Sans',sans-serif" }}>← Back</button>
                <button className="btn-gold" style={{ flex:2, opacity:valid2?1:0.5 }} onClick={() => valid2 && setStep(3)}>Continue to Payment →</button>
              </div>
            </>}

            {step===3 && <>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, marginBottom:22 }}>Payment</h3>
              <div style={{ display:"flex", marginBottom:24, border:"1.5px solid rgba(74,44,10,0.14)", borderRadius:4, overflow:"hidden" }}>
                {[["upi","📱 UPI"],["card","💳 Card"],["cod","💰 COD"]].map(([v,l]) => (
                  <button key={v} onClick={() => setForm(f => ({...f,payment:v}))} style={{ flex:1, padding:"11px 8px", background:form.payment===v?"var(--brown)":"white", color:form.payment===v?"white":"rgba(44,26,14,0.65)", border:"none", cursor:"pointer", fontSize:12, fontFamily:"'DM Sans',sans-serif", fontWeight:form.payment===v?600:400, transition:"all 0.2s", borderRight:"1px solid rgba(74,44,10,0.1)" }}>{l}</button>
                ))}
              </div>

              {form.payment==="upi" && (
                <div>
                  <div style={{ background:"linear-gradient(135deg,#FFF8EE,#FFF0E0)", border:"2px dashed rgba(212,160,23,0.38)", borderRadius:8, padding:22, textAlign:"center", marginBottom:16 }}>
                    <div style={{ fontSize:40, marginBottom:6 }}>📱</div>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, marginBottom:3 }}>Pay via UPI</div>
                    <div style={{ background:"white", border:"1px solid rgba(74,44,10,0.1)", borderRadius:4, padding:"9px 14px", display:"inline-block", fontSize:15, fontWeight:600, color:"var(--orange)", letterSpacing:0.8, marginTop:8 }}>kunal.dhundhur@upi</div>
                  </div>
                  <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>YOUR UPI ID</label>
                  <input value={form.upi} onChange={e => setForm(f => ({...f,upi:e.target.value}))} placeholder="yourname@paytm / @gpay / @phonepe" />
                </div>
              )}
              {form.payment==="card" && (
                <div style={{ display:"grid", gap:14 }}>
                  <div>
                    <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>CARD NUMBER</label>
                    <input value={form.card} onChange={e => setForm(f => ({...f,card:e.target.value}))} placeholder="1234 5678 9012 3456" maxLength={19} />
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div>
                      <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>EXPIRY</label>
                      <input value={form.expiry} onChange={e => setForm(f => ({...f,expiry:e.target.value}))} placeholder="MM / YY" maxLength={7} />
                    </div>
                    <div>
                      <label style={{ fontSize:11, letterSpacing:1, color:"rgba(44,26,14,0.45)", display:"block", marginBottom:5 }}>CVV</label>
                      <input value={form.cvv} onChange={e => setForm(f => ({...f,cvv:e.target.value}))} placeholder="•••" maxLength={3} type="password" />
                    </div>
                  </div>
                  <div style={{ fontSize:11, color:"rgba(44,26,14,0.45)", display:"flex", gap:6, alignItems:"center" }}>🔒 256-bit SSL encrypted · Your card data is safe</div>
                </div>
              )}
              {form.payment==="cod" && (
                <div style={{ background:"#F0FAF0", border:"1px solid rgba(58,107,53,0.2)", borderRadius:8, padding:22, textAlign:"center" }}>
                  <div style={{ fontSize:36, marginBottom:8 }}>💰</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, color:"var(--green)", marginBottom:6 }}>Cash on Delivery</div>
                  <p style={{ fontSize:13, color:"rgba(44,26,14,0.62)", lineHeight:1.7 }}>Pay when your mangoes arrive. A small COD convenience fee of ₹30 applies.</p>
                </div>
              )}

              <div style={{ display:"flex", gap:10, marginTop:24 }}>
                <button onClick={() => setStep(2)} style={{ flex:1, padding:"13px", background:"white", border:"1.5px solid rgba(74,44,10,0.18)", borderRadius:2, cursor:"pointer", fontSize:13, fontFamily:"'DM Sans',sans-serif" }}>← Back</button>
                <button className="btn-gold" style={{ flex:2, fontSize:14 }} onClick={onOrder}>🥭 Place Order · ₹{total.toLocaleString()}</button>
              </div>
            </>}
          </div>

          {/* Summary */}
          <div style={{ background:"white", borderRadius:4, padding:"24px 26px", border:"1px solid rgba(74,44,10,0.08)", position:"sticky", top:70 }}>
            <h4 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, marginBottom:18, paddingBottom:14, borderBottom:"1px solid rgba(74,44,10,0.08)" }}>Summary</h4>
            {cart.length===0 ? <div style={{ textAlign:"center", padding:"16px 0", opacity:0.35, fontSize:13 }}>No items selected yet</div> : <>
              {cart.map(item => (
                <div key={item.id} style={{ display:"flex", justifyContent:"space-between", marginBottom:10, fontSize:13 }}>
                  <div>
                    <div style={{ fontWeight:500, maxWidth:150, lineHeight:1.4 }}>{item.name}</div>
                    <div style={{ color:"rgba(44,26,14,0.4)", fontSize:11 }}>× {item.qty}</div>
                  </div>
                  <span style={{ fontWeight:600 }}>₹{(item.price*item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop:"1px solid rgba(74,44,10,0.08)", marginTop:14, paddingTop:14 }}>
                {[["Subtotal",`₹${total.toLocaleString()}`,"",""],["You save",`−₹${savings.toLocaleString()}`,"var(--green)",""],["Delivery","FREE","var(--green)","600"]].map(([l,v,c,w]) => (
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:c||"rgba(44,26,14,0.45)", marginBottom:5, fontWeight:w||400 }}><span>{l}</span><span>{v}</span></div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:19, fontWeight:700, marginTop:12, paddingTop:12, borderTop:"1px solid rgba(74,44,10,0.08)" }}>
                  <span style={{ fontFamily:"'Cormorant Garamond',serif" }}>Total</span>
                  <span style={{ color:"var(--orange)" }}>₹{total.toLocaleString()}</span>
                </div>
              </div>
            </>}
            <div style={{ marginTop:16, padding:"12px 14px", background:"#F0FAF0", borderRadius:4, fontSize:11, color:"var(--green)", lineHeight:1.65 }}>
              🌿 Genuine Ratnagiri Hapus. Fresh delivery in 24–48 hours.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessPage({ setPage, setOrderDone }) {
  return (
    <div style={{ minHeight:"100vh", background:"var(--cream)", display:"flex", alignItems:"center", justifyContent:"center", padding:"80px 5%", textAlign:"center" }}>
      <div style={{ maxWidth:520, animation:"fadeUp 0.7s ease" }}>
        <div style={{ fontSize:88, marginBottom:16, animation:"float 3s ease-in-out infinite" }}>🥭</div>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,var(--gold),var(--orange))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, margin:"0 auto 22px", color:"white" }}>✓</div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:46, fontWeight:300, color:"var(--brown)", marginBottom:10 }}>Order Placed!</h2>
        <p style={{ fontSize:16, color:"rgba(44,26,14,0.62)", lineHeight:1.85, marginBottom:8 }}>
          Thank you for ordering from <strong>Dhundhur Mangoes</strong>. Kunal will personally ensure your Ratnagiri Alphonso mangoes are packed with love and care.
        </p>
        <p style={{ fontSize:14, color:"rgba(44,26,14,0.45)", marginBottom:32 }}>🚚 Delivery within 24–48 hrs · Kunal will call to confirm</p>
        <button className="btn-gold" style={{ padding:"14px 36px" }} onClick={() => { setPage("home"); setOrderDone(false); }}>← Back to Home</button>
      </div>
    </div>
  );
}
