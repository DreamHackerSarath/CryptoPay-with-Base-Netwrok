import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
// Aesthetic: "Midnight Operator" — deep carbon backgrounds, electric jade accents,
// editorial typography. Think Bloomberg Terminal meets Stripe meets Coinbase.
// Fonts: Bebas Neue (display) + IBM Plex Mono (numbers) + Outfit (body)

const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;600&family=Outfit:wght@300;400;500;600;700&display=swap');
`;

const CSS = `
  :root {
    --bg-void: #050709;
    --bg-base: #0A0C10;
    --bg-surface: #0F1117;
    --bg-elevated: #161B24;
    --bg-overlay: #1C2333;
    --border-subtle: rgba(255,255,255,0.06);
    --border-default: rgba(255,255,255,0.10);
    --border-strong: rgba(255,255,255,0.18);
    --jade: #00E87A;
    --jade-dim: rgba(0,232,122,0.12);
    --jade-glow: rgba(0,232,122,0.25);
    --cyan: #00D4FF;
    --amber: #F5A623;
    --red: #FF4444;
    --text-primary: #F0F4FF;
    --text-secondary: rgba(240,244,255,0.55);
    --text-muted: rgba(240,244,255,0.30);
    --font-display: 'Bebas Neue', sans-serif;
    --font-mono: 'IBM Plex Mono', monospace;
    --font-body: 'Outfit', sans-serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    font-family: var(--font-body);
    background: var(--bg-void);
    color: var(--text-primary);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg-base); }
  ::-webkit-scrollbar-thumb { background: var(--bg-overlay); border-radius: 2px; }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; } to { opacity: 1; }
  }
  @keyframes pulse-jade {
    0%, 100% { box-shadow: 0 0 0 0 var(--jade-glow); }
    50% { box-shadow: 0 0 0 8px transparent; }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .animate-fadeUp { animation: fadeUp 0.4s ease both; }
  .animate-fadeIn { animation: fadeIn 0.3s ease both; }

  /* Grid noise texture overlay */
  .noise::before {
    content: '';
    position: fixed;
    inset: 0;
    opacity: 0.018;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
  }

  /* Jade glow card */
  .card-glow:hover { box-shadow: 0 0 0 1px var(--border-default), 0 8px 32px rgba(0,0,0,0.4); }
  
  /* Skeleton loading */
  .skeleton {
    background: linear-gradient(90deg, var(--bg-elevated) 25%, var(--bg-overlay) 50%, var(--bg-elevated) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 4px;
  }

  /* Crypto badge */
  .crypto-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 10px; border-radius: 20px;
    font-family: var(--font-mono); font-size: 11px; font-weight: 600;
    border: 1px solid var(--border-default);
    background: var(--bg-elevated);
    transition: all 0.15s ease;
    cursor: pointer;
  }
  .crypto-badge:hover { border-color: var(--jade); color: var(--jade); }
  .crypto-badge.active { border-color: var(--jade); background: var(--jade-dim); color: var(--jade); }

  /* Input style */
  .input-field {
    width: 100%; padding: 14px 16px;
    background: var(--bg-elevated); border: 1px solid var(--border-default);
    border-radius: 10px; color: var(--text-primary);
    font-family: var(--font-body); font-size: 15px;
    outline: none; transition: all 0.15s ease;
  }
  .input-field:focus { border-color: var(--jade); box-shadow: 0 0 0 3px var(--jade-dim); }
  .input-field::placeholder { color: var(--text-muted); }

  /* Primary button */
  .btn-primary {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 14px 24px; border-radius: 10px;
    background: var(--jade); color: #050709;
    font-family: var(--font-body); font-size: 15px; font-weight: 700;
    border: none; cursor: pointer;
    transition: all 0.15s ease;
    animation: pulse-jade 3s infinite;
  }
  .btn-primary:hover { background: #00FF88; transform: translateY(-1px); box-shadow: 0 8px 24px var(--jade-glow); }
  .btn-primary:active { transform: translateY(0); }

  /* Secondary button */
  .btn-secondary {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 12px 20px; border-radius: 10px;
    background: transparent; color: var(--text-primary);
    font-family: var(--font-body); font-size: 14px; font-weight: 500;
    border: 1px solid var(--border-default); cursor: pointer;
    transition: all 0.15s ease;
  }
  .btn-secondary:hover { border-color: var(--border-strong); background: var(--bg-elevated); }

  /* Nav */
  .nav-item {
    padding: 8px 14px; border-radius: 8px;
    font-size: 13px; font-weight: 500; color: var(--text-secondary);
    cursor: pointer; transition: all 0.15s ease;
    display: flex; align-items: center; gap: 8px;
  }
  .nav-item:hover { color: var(--text-primary); background: var(--bg-elevated); }
  .nav-item.active { color: var(--jade); background: var(--jade-dim); }

  /* Status badge */
  .status { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .status-success { background: rgba(0,232,122,0.12); color: var(--jade); }
  .status-pending { background: rgba(245,166,35,0.12); color: var(--amber); }
  .status-failed  { background: rgba(255,68,68,0.12);  color: var(--red); }
  .status-processing { background: rgba(0,212,255,0.12); color: var(--cyan); }

  /* Ticker tape */
  .ticker-wrap { overflow: hidden; white-space: nowrap; }
  .ticker-inner { display: inline-flex; animation: ticker 30s linear infinite; }

  /* QR placeholder */
  .qr-grid { display: grid; grid-template-columns: repeat(15,1fr); gap: 2px; width: 120px; height: 120px; }
  .qr-cell { border-radius: 1px; }

  /* Chart bar */
  .chart-bar {
    background: linear-gradient(180deg, var(--jade) 0%, rgba(0,232,122,0.3) 100%);
    border-radius: 3px 3px 0 0; transition: all 0.3s ease;
  }
  .chart-bar:hover { background: var(--jade); }

  /* Sidebar */
  .sidebar { width: 220px; min-height: 100vh; background: var(--bg-surface); border-right: 1px solid var(--border-subtle); display: flex; flex-direction: column; padding: 20px 12px; }
  
  /* Section anim delays */
  .delay-1 { animation-delay: 0.05s; }
  .delay-2 { animation-delay: 0.10s; }
  .delay-3 { animation-delay: 0.15s; }
  .delay-4 { animation-delay: 0.20s; }
  .delay-5 { animation-delay: 0.25s; }
`;

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────
const OPERATORS = [
  { id: "jio",    name: "Jio",          color: "#0062FF", logo: "J" },
  { id: "airtel", name: "Airtel",       color: "#E40000", logo: "A" },
  { id: "vi",     name: "Vi",           color: "#7B2FBE", logo: "V" },
  { id: "bsnl",   name: "BSNL",         color: "#006400", logo: "B" },
];

const PLANS = [
  { id: 1, amount: 149, validity: "24 days",  data: "1GB/day",  calls: "Unlimited", sms: 100, tag: null },
  { id: 2, amount: 199, validity: "28 days",  data: "1.5GB/day",calls: "Unlimited", sms: 100, tag: "Popular" },
  { id: 3, amount: 299, validity: "28 days",  data: "2GB/day",  calls: "Unlimited", sms: 100, tag: null },
  { id: 4, amount: 399, validity: "56 days",  data: "2.5GB/day",calls: "Unlimited", sms: 100, tag: "Best Value" },
  { id: 5, amount: 599, validity: "84 days",  data: "2GB/day",  calls: "Unlimited", sms: 100, tag: null },
  { id: 6, amount: 999, validity: "365 days", data: "2.5GB/day",calls: "Unlimited", sms: 100, tag: "Annual" },
];

const CRYPTOS = [
  { id: "BTC",   name: "Bitcoin",       symbol: "BTC",  color: "#F7931A", icon: "₿" },
  { id: "ETH",   name: "Ethereum",      symbol: "ETH",  color: "#627EEA", icon: "Ξ" },
  { id: "USDT",  name: "Tether",        symbol: "USDT", color: "#26A17B", icon: "₮" },
  { id: "LTC",   name: "Litecoin",      symbol: "LTC",  color: "#BFBBBB", icon: "Ł" },
];

const TRANSACTIONS = [
  { id: "TXN001", type: "recharge", number: "+91 98765 43210", operator: "Jio",    amount: 299, crypto: "USDT", status: "success",    time: "2 min ago" },
  { id: "TXN002", type: "recharge", number: "+91 87654 32109", operator: "Airtel", amount: 199, crypto: "BTC",  status: "pending",    time: "8 min ago" },
  { id: "TXN003", type: "recharge", number: "+1 415 555 0102", operator: "T-Mobile",amount: 40, crypto: "ETH",  status: "success",    time: "23 min ago" },
  { id: "TXN004", type: "gift",     number: "Amazon Gift Card",operator: "Amazon", amount: 500, crypto: "USDT", status: "success",    time: "1h ago" },
  { id: "TXN005", type: "recharge", number: "+44 7911 123456", operator: "EE",     amount: 25,  crypto: "LTC",  status: "failed",     time: "2h ago" },
  { id: "TXN006", type: "bill",     number: "Electricity Bill",operator: "BESCOM", amount: 1250, crypto: "USDT", status: "success",   time: "4h ago" },
];

const ADMIN_STATS = [
  { label: "Total Revenue",    value: "₹8,42,391", change: "+12.4%", up: true },
  { label: "Active Orders",    value: "247",        change: "+8.1%",  up: true },
  { label: "Total Users",      value: "18,432",     change: "+22.7%", up: true },
  { label: "Failed Txns",      value: "34",         change: "-5.2%",  up: false },
];

const CHART_DATA = [42, 65, 55, 80, 73, 92, 68, 88, 75, 95, 82, 100, 78, 88, 91];
const TICKER_DATA = [
  { sym: "BTC/INR", price: "₹58,24,310", chg: "+2.3%" },
  { sym: "ETH/INR", price: "₹2,94,120",  chg: "+1.8%" },
  { sym: "USDT/INR",price: "₹83.42",     chg: "+0.1%" },
  { sym: "LTC/INR", price: "₹7,842",     chg: "+3.2%" },
  { sym: "BNB/INR", price: "₹42,180",    chg: "+0.9%" },
];

// ─── QR CODE COMPONENT ─────────────────────────────────────────────────────────
const FakeQR = () => {
  const cells = Array.from({ length: 225 }, (_, i) => {
    const r = Math.floor(i / 15), c = i % 15;
    const isCorner = (r < 3 && c < 3) || (r < 3 && c > 11) || (r > 11 && c < 3);
    const isBorder = (r === 0 || r === 14 || c === 0 || c === 14);
    return isCorner || (Math.random() > 0.55 && !isBorder);
  });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(15,1fr)", gap: "2px", width: 120, height: 120 }}>
      {cells.map((filled, i) => (
        <div key={i} style={{ background: filled ? "var(--text-primary)" : "transparent", borderRadius: 1 }} />
      ))}
    </div>
  );
};

// ─── TICKER TAPE ───────────────────────────────────────────────────────────────
const TickerTape = () => {
  const items = [...TICKER_DATA, ...TICKER_DATA];
  return (
    <div className="ticker-wrap" style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-subtle)", padding: "8px 0" }}>
      <div className="ticker-inner">
        {items.map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10, marginRight: 40, fontSize: 12, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-muted)" }}>{item.sym}</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{item.price}</span>
            <span style={{ color: "var(--jade)" }}>{item.chg}</span>
            <span style={{ color: "var(--border-default)" }}>│</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── NAVIGATION ────────────────────────────────────────────────────────────────
const TopNav = ({ currentView, setView, isAdmin, setIsAdmin }) => (
  <nav style={{
    position: "sticky", top: 0, zIndex: 100,
    background: "rgba(5,7,9,0.92)", backdropFilter: "blur(20px)",
    borderBottom: "1px solid var(--border-subtle)",
    padding: "0 24px", display: "flex", alignItems: "center",
    height: 60, gap: 24
  }}>
    <div onClick={() => setView("landing")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8, background: "var(--jade)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-display)", fontSize: 18, color: "#050709", fontWeight: 900
      }}>⚡</div>
      <span style={{ fontFamily: "var(--font-display)", fontSize: 20, letterSpacing: 2, color: "var(--text-primary)" }}>CRYPTOPAY</span>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 2, flex: 1, marginLeft: 16 }}>
      {[
        { id: "landing",   label: "Home" },
        { id: "recharge",  label: "Recharge" },
        { id: "giftcards", label: "Gift Cards" },
        { id: "bills",     label: "Bills" },
        { id: "dashboard", label: "Dashboard" },
      ].map(item => (
        <button key={item.id} className={`nav-item ${currentView === item.id ? "active" : ""}`} onClick={() => setView(item.id)}>
          {item.label}
        </button>
      ))}
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <button className="btn-secondary" style={{ padding: "8px 14px", fontSize: 13 }} onClick={() => setView("dashboard")}>
        Dashboard
      </button>
      <button className="btn-secondary" style={{ padding: "8px 14px", fontSize: 13, color: "var(--amber)", borderColor: "rgba(245,166,35,0.3)" }} onClick={() => { setIsAdmin(true); setView("admin"); }}>
        Admin
      </button>
      <div style={{
        width: 34, height: 34, borderRadius: "50%", background: "var(--bg-overlay)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, fontWeight: 700, cursor: "pointer", border: "1px solid var(--border-default)"
      }}>S</div>
    </div>
  </nav>
);

// ─── LANDING PAGE ──────────────────────────────────────────────────────────────
const LandingPage = ({ setView }) => (
  <div>
    <TickerTape />
    {/* Hero */}
    <section style={{
      minHeight: "88vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 24px", textAlign: "center", position: "relative",
      overflow: "hidden"
    }}>
      {/* Radial glow background */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,232,122,0.08) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />
      
      <div className="animate-fadeUp" style={{ marginBottom: 16, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
        {["🌍 170+ Countries", "₿ 4 Cryptocurrencies", "⚡ Instant Delivery"].map(t => (
          <span key={t} style={{
            padding: "5px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500,
            background: "var(--bg-surface)", border: "1px solid var(--border-default)",
            color: "var(--text-secondary)"
          }}>{t}</span>
        ))}
      </div>

      <h1 className="animate-fadeUp delay-1" style={{
        fontFamily: "var(--font-display)", fontSize: "clamp(48px,8vw,96px)",
        lineHeight: 0.95, letterSpacing: 2, marginBottom: 24,
        maxWidth: 900
      }}>
        RECHARGE ANYTHING<br />
        <span style={{ color: "var(--jade)", WebkitTextStroke: "1px var(--jade)" }}>PAY WITH CRYPTO</span>
      </h1>

      <p className="animate-fadeUp delay-2" style={{
        fontSize: 18, color: "var(--text-secondary)", maxWidth: 540,
        lineHeight: 1.7, marginBottom: 48
      }}>
        Top up mobile phones, buy gift cards, and pay bills globally using Bitcoin, Ethereum, USDT, and Litecoin. Instant delivery, zero fuss.
      </p>

      <div className="animate-fadeUp delay-3" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <button className="btn-primary" style={{ fontSize: 16, padding: "16px 36px" }} onClick={() => setView("recharge")}>
          Start Recharging →
        </button>
        <button className="btn-secondary" style={{ fontSize: 16, padding: "16px 28px" }} onClick={() => setView("dashboard")}>
          View Dashboard
        </button>
      </div>

      {/* Stats bar */}
      <div className="animate-fadeUp delay-4" style={{
        display: "flex", gap: 0, marginTop: 72,
        background: "var(--bg-surface)", border: "1px solid var(--border-subtle)",
        borderRadius: 16, overflow: "hidden"
      }}>
        {[
          { val: "18,432+", label: "Active Users" },
          { val: "₹8.4Cr+", label: "Processed" },
          { val: "170+",    label: "Countries" },
          { val: "99.8%",   label: "Uptime" },
        ].map((s, i) => (
          <div key={i} style={{
            padding: "20px 32px", textAlign: "center",
            borderRight: i < 3 ? "1px solid var(--border-subtle)" : "none"
          }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--jade)", letterSpacing: 1 }}>{s.val}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Services */}
    <section style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, letterSpacing: 2, marginBottom: 8, textAlign: "center" }}>WHAT YOU CAN DO</h2>
      <p style={{ color: "var(--text-secondary)", textAlign: "center", marginBottom: 40, fontSize: 15 }}>One platform, every payment use case</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
        {[
          { icon: "📱", title: "Mobile Recharge", desc: "Recharge Jio, Airtel, Vi, BSNL and 400+ operators worldwide", cta: "Recharge Now", view: "recharge" },
          { icon: "🎁", title: "Gift Cards",       desc: "Amazon, Flipkart, Steam, Netflix and hundreds more brands", cta: "Buy Gift Cards", view: "giftcards" },
          { icon: "⚡", title: "Bill Payments",   desc: "Electricity, water, gas, broadband — pay any bill instantly", cta: "Pay Bills", view: "bills" },
          { icon: "💳", title: "eSIM",             desc: "Get a data eSIM for travel in 150+ countries, instantly", cta: "Coming Soon", view: null },
        ].map(s => (
          <div key={s.title} className="card-glow" style={{
            background: "var(--bg-surface)", border: "1px solid var(--border-subtle)",
            borderRadius: 16, padding: 28, transition: "all 0.2s ease",
          }}>
            <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>{s.desc}</p>
            <button
              className={s.view ? "btn-primary" : "btn-secondary"}
              style={{ fontSize: 13, padding: "10px 18px", width: "100%", opacity: s.view ? 1 : 0.6 }}
              onClick={() => s.view && setView(s.view)}
            >{s.cta}</button>
          </div>
        ))}
      </div>
    </section>

    {/* Supported Crypto */}
    <section style={{ padding: "40px 24px 80px", maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
      <p style={{ color: "var(--text-muted)", fontSize: 12, textTransform: "uppercase", letterSpacing: 2, marginBottom: 20 }}>Accepted Cryptocurrencies</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        {CRYPTOS.map(c => (
          <div key={c.id} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "12px 20px", borderRadius: 12,
            background: "var(--bg-surface)", border: "1px solid var(--border-default)"
          }}>
            <span style={{ fontSize: 22, color: c.color }}>{c.icon}</span>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{c.name}</div>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>{c.symbol}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// ─── RECHARGE FLOW ─────────────────────────────────────────────────────────────
const RechargePage = ({ setView, setPaymentData }) => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [selectedOp, setSelectedOp] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [detecting, setDetecting] = useState(false);

  const detectOperator = () => {
    if (phone.length >= 10) {
      setDetecting(true);
      setTimeout(() => {
        setSelectedOp(OPERATORS[Math.floor(Math.random() * OPERATORS.length)]);
        setDetecting(false);
        setStep(2);
      }, 1200);
    }
  };

  const handleProceed = () => {
    const amount = selectedPlan?.amount || parseInt(customAmount);
    if (!amount) return;
    setPaymentData({ phone, operator: selectedOp, plan: selectedPlan, amount });
    setView("payment");
  };

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px" }}>
      {/* Progress */}
      <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
        {["Enter Number", "Select Plan", "Pay with Crypto"].map((s, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{
              height: 3, borderRadius: 2,
              background: i < step ? "var(--jade)" : i === step - 1 ? "var(--jade)" : "var(--bg-overlay)"
            }} />
            <span style={{ fontSize: 11, color: i < step ? "var(--jade)" : "var(--text-muted)", fontWeight: i === step - 1 ? 600 : 400 }}>{s}</span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="animate-fadeUp">
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 40, letterSpacing: 2, marginBottom: 8 }}>MOBILE RECHARGE</h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 36, fontSize: 15 }}>Enter the mobile number you want to top up</p>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Mobile Number</label>
            <div style={{ position: "relative" }}>
              <select style={{
                position: "absolute", left: 1, top: 1, bottom: 1, width: 90,
                background: "var(--bg-overlay)", border: "none", borderRight: "1px solid var(--border-default)",
                borderRadius: "9px 0 0 9px", color: "var(--text-secondary)", fontSize: 13,
                paddingLeft: 12, outline: "none", cursor: "pointer"
              }}>
                <option>🇮🇳 +91</option>
                <option>🇺🇸 +1</option>
                <option>🇬🇧 +44</option>
                <option>🇦🇪 +971</option>
              </select>
              <input
                className="input-field"
                style={{ paddingLeft: 104 }}
                placeholder="98765 43210"
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                onKeyDown={e => e.key === "Enter" && detectOperator()}
              />
            </div>
          </div>

          {/* Manual operator select */}
          <div style={{ marginBottom: 28 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Operator</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
              {OPERATORS.map(op => (
                <div key={op.id}
                  onClick={() => setSelectedOp(op)}
                  style={{
                    padding: "14px 10px", borderRadius: 10, textAlign: "center", cursor: "pointer",
                    background: selectedOp?.id === op.id ? "var(--jade-dim)" : "var(--bg-elevated)",
                    border: `1px solid ${selectedOp?.id === op.id ? "var(--jade)" : "var(--border-subtle)"}`,
                    transition: "all 0.15s ease"
                  }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%", background: op.color,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 8px", fontSize: 16, fontWeight: 900, color: "#fff"
                  }}>{op.logo}</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{op.name}</div>
                </div>
              ))}
            </div>
          </div>

          <button className="btn-primary" style={{ width: "100%", fontSize: 15 }}
            onClick={detectOperator} disabled={phone.length < 10}>
            {detecting ? (
              <><span style={{ display: "inline-block", animation: "spin 0.8s linear infinite", marginRight: 6 }}>⟳</span> Detecting…</>
            ) : "Continue →"}
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadeUp">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", background: selectedOp?.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 900, color: "#fff"
            }}>{selectedOp?.logo}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>+91 {phone}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{selectedOp?.name} Prepaid</div>
            </div>
            <button className="btn-secondary" style={{ marginLeft: "auto", fontSize: 12, padding: "6px 14px" }} onClick={() => setStep(1)}>
              ← Change
            </button>
          </div>

          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: 2, marginBottom: 20 }}>SELECT A PLAN</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
            {PLANS.map(plan => (
              <div key={plan.id}
                onClick={() => { setSelectedPlan(plan); setCustomAmount(""); }}
                style={{
                  padding: "16px 20px", borderRadius: 12, cursor: "pointer",
                  background: selectedPlan?.id === plan.id ? "var(--jade-dim)" : "var(--bg-elevated)",
                  border: `1px solid ${selectedPlan?.id === plan.id ? "var(--jade)" : "var(--border-subtle)"}`,
                  display: "flex", alignItems: "center", gap: 16, transition: "all 0.15s ease",
                  position: "relative", overflow: "hidden"
                }}>
                {plan.tag && (
                  <span style={{
                    position: "absolute", top: 0, right: 0, fontSize: 10, fontWeight: 700,
                    padding: "4px 10px", background: plan.tag === "Best Value" ? "var(--jade)" : "var(--amber)",
                    color: "#050709", borderRadius: "0 12px 0 8px"
                  }}>{plan.tag}</span>
                )}
                <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: selectedPlan?.id === plan.id ? "var(--jade)" : "var(--text-primary)" }}>
                  ₹{plan.amount}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 12, fontSize: 13, color: "var(--text-secondary)" }}>
                    <span>📶 {plan.data}</span>
                    <span>📞 {plan.calls}</span>
                    <span>✉️ {plan.sms} SMS</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Valid: {plan.validity}</div>
                </div>
                {selectedPlan?.id === plan.id && <span style={{ color: "var(--jade)", fontSize: 18 }}>✓</span>}
              </div>
            ))}
          </div>

          {/* Custom amount */}
          <div style={{ padding: "16px 20px", background: "var(--bg-elevated)", borderRadius: 12, border: "1px solid var(--border-subtle)", marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Or Enter Custom Amount</label>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--text-muted)" }}>₹</span>
              <input className="input-field" placeholder="Enter amount" type="number" value={customAmount}
                onChange={e => { setCustomAmount(e.target.value); setSelectedPlan(null); }} />
            </div>
          </div>

          <button className="btn-primary" style={{ width: "100%", fontSize: 15 }}
            onClick={handleProceed} disabled={!selectedPlan && !customAmount}>
            Proceed to Payment →
          </button>
        </div>
      )}
    </div>
  );
};

// ─── PAYMENT PAGE ──────────────────────────────────────────────────────────────
const PaymentPage = ({ paymentData, setView }) => {
  const [selectedCrypto, setSelectedCrypto] = useState(CRYPTOS[2]); // USDT default
  const [timeLeft, setTimeLeft] = useState(899);
  const [confirmed, setConfirmed] = useState(false);
  const [checking, setChecking] = useState(false);

  const rates = { BTC: 5824310, ETH: 294120, USDT: 83.42, LTC: 7842 };
  const cryptoAmount = paymentData ? (paymentData.amount / rates[selectedCrypto.id]).toFixed(selectedCrypto.id === "USDT" ? 2 : 6) : 0;
  const walletAddr = "bc1qxy2kgdygjrsqtzq2n0yrf249dmt6sfu93hnuqw";
  const shortAddr = walletAddr.slice(0, 16) + "..." + walletAddr.slice(-8);

  useEffect(() => {
    if (!confirmed) {
      const t = setInterval(() => setTimeLeft(p => p > 0 ? p - 1 : 0), 1000);
      return () => clearInterval(t);
    }
  }, [confirmed]);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  const simulateConfirm = () => {
    setChecking(true);
    setTimeout(() => { setChecking(false); setConfirmed(true); }, 2500);
  };

  if (!paymentData) return (
    <div style={{ textAlign: "center", padding: "80px 24px" }}>
      <p style={{ color: "var(--text-secondary)" }}>No payment data. Please start a recharge.</p>
      <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => setView("recharge")}>Start Recharge</button>
    </div>
  );

  if (confirmed) return (
    <div style={{ maxWidth: 480, margin: "80px auto", padding: "0 24px", textAlign: "center" }} className="animate-fadeUp">
      <div style={{
        width: 80, height: 80, borderRadius: "50%", background: "var(--jade-dim)",
        border: "2px solid var(--jade)", display: "flex", alignItems: "center",
        justifyContent: "center", margin: "0 auto 24px", fontSize: 36
      }}>✓</div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 40, letterSpacing: 2, color: "var(--jade)", marginBottom: 8 }}>RECHARGE DONE!</h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 15, marginBottom: 8 }}>
        ₹{paymentData.amount} credited to <strong>+91 {paymentData.phone}</strong>
      </p>
      <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 32 }}>
        {paymentData.operator?.name} · {paymentData.plan?.validity || "Custom"} validity
      </p>
      <div style={{ background: "var(--bg-surface)", borderRadius: 12, padding: 20, border: "1px solid var(--border-subtle)", marginBottom: 24, textAlign: "left" }}>
        {[
          ["Transaction ID", "TXN" + Math.random().toString(36).slice(2,8).toUpperCase()],
          ["Amount Paid", cryptoAmount + " " + selectedCrypto.symbol],
          ["INR Value", "₹" + paymentData.amount],
          ["Network", selectedCrypto.id === "USDT" ? "TRC20" : selectedCrypto.name],
          ["Status", "✅ Confirmed"],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)", fontSize: 13 }}>
            <span style={{ color: "var(--text-muted)" }}>{k}</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setView("dashboard")}>View Dashboard</button>
        <button className="btn-primary" style={{ flex: 1 }} onClick={() => setView("recharge")}>New Recharge</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "48px 24px" }}>
      <h1 className="animate-fadeUp" style={{ fontFamily: "var(--font-display)", fontSize: 36, letterSpacing: 2, marginBottom: 4 }}>CRYPTO PAYMENT</h1>
      <p className="animate-fadeUp delay-1" style={{ color: "var(--text-secondary)", marginBottom: 32, fontSize: 14 }}>
        Send exactly the amount below to complete your order
      </p>

      {/* Order summary */}
      <div className="animate-fadeUp delay-1" style={{
        background: "var(--bg-surface)", borderRadius: 12, padding: "16px 20px",
        border: "1px solid var(--border-subtle)", marginBottom: 20, display: "flex", justifyContent: "space-between"
      }}>
        <div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1 }}>Recharging</div>
          <div style={{ fontWeight: 700, marginTop: 4 }}>+91 {paymentData.phone} · {paymentData.operator?.name}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1 }}>Amount</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--jade)" }}>₹{paymentData.amount}</div>
        </div>
      </div>

      {/* Crypto selector */}
      <div className="animate-fadeUp delay-2" style={{ marginBottom: 20 }}>
        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Pay With</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CRYPTOS.map(c => (
            <button key={c.id} className={`crypto-badge ${selectedCrypto.id === c.id ? "active" : ""}`}
              onClick={() => setSelectedCrypto(c)}>
              <span style={{ color: c.color }}>{c.icon}</span> {c.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Payment widget */}
      <div className="animate-fadeUp delay-3" style={{
        background: "var(--bg-surface)", borderRadius: 16, padding: 28,
        border: "1px solid var(--border-default)", marginBottom: 20
      }}>
        {/* Amount to send */}
        <div style={{ textAlign: "center", padding: "16px 0 20px", borderBottom: "1px solid var(--border-subtle)", marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Send Exactly</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 32, fontWeight: 700, color: selectedCrypto.color }}>
            {cryptoAmount} {selectedCrypto.symbol}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>≈ ₹{paymentData.amount} INR</div>
        </div>

        {/* QR + Address */}
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <div style={{
            padding: 10, background: "#fff", borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0
          }}>
            <FakeQR />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Wallet Address</div>
            <div style={{
              fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-primary)",
              background: "var(--bg-elevated)", padding: "10px 12px", borderRadius: 8,
              wordBreak: "break-all", lineHeight: 1.6, border: "1px solid var(--border-subtle)",
              marginBottom: 10
            }}>{shortAddr}</div>
            <button className="btn-secondary" style={{ fontSize: 12, padding: "8px 14px", width: "100%" }}>
              📋 Copy Full Address
            </button>
          </div>
        </div>

        {/* Timer */}
        <div style={{
          marginTop: 20, padding: "12px 16px", background: timeLeft < 120 ? "rgba(255,68,68,0.08)" : "var(--bg-elevated)",
          borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center",
          border: `1px solid ${timeLeft < 120 ? "rgba(255,68,68,0.2)" : "var(--border-subtle)"}`
        }}>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>⏱ Time remaining</span>
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: 20, fontWeight: 700,
            color: timeLeft < 120 ? "var(--red)" : "var(--jade)"
          }}>{mins}:{secs}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setView("recharge")}>← Cancel</button>
        <button className="btn-primary" style={{ flex: 2 }} onClick={simulateConfirm}>
          {checking ? (
            <><span style={{ display: "inline-block", animation: "spin 0.8s linear infinite" }}>⟳</span> Verifying…</>
          ) : "✓ I've Sent Payment"}
        </button>
      </div>

      <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", marginTop: 16 }}>
        Payment auto-detects after 1 blockchain confirmation · Powered by BTCPay Server
      </p>
    </div>
  );
};

// ─── GIFT CARDS PAGE ────────────────────────────────────────────────────────────
const GiftCardsPage = ({ setView, setPaymentData }) => {
  const cards = [
    { name: "Amazon India", icon: "🛒", color: "#FF9900", amounts: [500, 1000, 2000, 5000] },
    { name: "Flipkart",     icon: "🛍", color: "#2874F0", amounts: [250, 500, 1000, 2500] },
    { name: "Steam",        icon: "🎮", color: "#1B2838", amounts: [500, 1000, 2000] },
    { name: "Netflix",      icon: "🎬", color: "#E50914", amounts: [299, 499, 649] },
    { name: "Spotify",      icon: "🎵", color: "#1DB954", amounts: [119, 179, 389] },
    { name: "Myntra",       icon: "👗", color: "#F26522", amounts: [500, 1000, 2000] },
    { name: "Zomato",       icon: "🍕", color: "#CB202D", amounts: [100, 200, 500] },
    { name: "BookMyShow",   icon: "🎭", color: "#E2153B", amounts: [200, 500, 1000] },
  ];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 24px" }}>
      <h1 className="animate-fadeUp" style={{ fontFamily: "var(--font-display)", fontSize: 40, letterSpacing: 2, marginBottom: 8 }}>GIFT CARDS</h1>
      <p className="animate-fadeUp delay-1" style={{ color: "var(--text-secondary)", marginBottom: 36, fontSize: 15 }}>Instant delivery to email · Pay with crypto</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
        {cards.map((card, i) => (
          <div key={card.name} className={`card-glow animate-fadeUp`} style={{ animationDelay: `${i * 0.05}s`,
            background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: 16, overflow: "hidden"
          }}>
            <div style={{ background: card.color + "22", borderBottom: "1px solid var(--border-subtle)", padding: "24px 20px", display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontSize: 32 }}>{card.icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{card.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Gift Card</div>
              </div>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                {card.amounts.map(a => (
                  <button key={a} className="btn-secondary" style={{ fontSize: 12, padding: "5px 10px" }}
                    onClick={() => { setPaymentData({ phone: card.name + " Gift Card", operator: { name: card.name, color: card.color, logo: card.icon }, plan: null, amount: a }); setView("payment"); }}>
                    ₹{a}
                  </button>
                ))}
              </div>
              <button className="btn-primary" style={{ width: "100%", fontSize: 13, padding: "10px" }}
                onClick={() => { setPaymentData({ phone: card.name + " Gift Card", operator: { name: card.name, color: card.color, logo: card.icon }, plan: null, amount: card.amounts[1] }); setView("payment"); }}>
                Buy Now →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── BILLS PAGE ─────────────────────────────────────────────────────────────────
const BillsPage = ({ setView, setPaymentData }) => {
  const cats = [
    { name: "Electricity", icon: "⚡", providers: ["BESCOM", "TNEB", "MSEDCL", "BSES Rajdhani"] },
    { name: "Water",        icon: "💧", providers: ["BWSSB", "Chennai Metro Water", "Delhi Jal Board"] },
    { name: "Gas",          icon: "🔥", providers: ["IGL", "MGL", "Gujarat Gas", "GAIL"] },
    { name: "Broadband",    icon: "📡", providers: ["Jio Fiber", "Airtel Xstream", "ACT", "BSNL"] },
    { name: "DTH",          icon: "📺", providers: ["Tata Sky", "Airtel Digital TV", "Sun Direct", "Dish TV"] },
    { name: "Insurance",    icon: "🛡", providers: ["LIC", "HDFC Life", "SBI Life"] },
  ];
  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState("");

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "48px 24px" }}>
      <h1 className="animate-fadeUp" style={{ fontFamily: "var(--font-display)", fontSize: 40, letterSpacing: 2, marginBottom: 8 }}>BILL PAYMENTS</h1>
      <p className="animate-fadeUp delay-1" style={{ color: "var(--text-secondary)", marginBottom: 36, fontSize: 15 }}>Pay any utility bill using cryptocurrency via BBPS</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 12, marginBottom: 32 }}>
        {cats.map(c => (
          <div key={c.name} onClick={() => setSelected(c)}
            style={{
              padding: "20px 16px", borderRadius: 12, textAlign: "center", cursor: "pointer",
              background: selected?.name === c.name ? "var(--jade-dim)" : "var(--bg-surface)",
              border: `1px solid ${selected?.name === c.name ? "var(--jade)" : "var(--border-subtle)"}`,
              transition: "all 0.15s ease"
            }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="animate-fadeUp" style={{ background: "var(--bg-surface)", borderRadius: 16, padding: 28, border: "1px solid var(--border-default)" }}>
          <h3 style={{ fontWeight: 700, marginBottom: 20, fontSize: 18 }}>{selected.icon} {selected.name} Bill</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Provider</label>
              <select className="input-field" style={{ cursor: "pointer" }}>
                {selected.providers.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Consumer Number</label>
              <input className="input-field" placeholder="e.g. 1234567890" />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Amount (₹)</label>
              <input className="input-field" placeholder="Enter amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
          </div>
          <button className="btn-primary" style={{ width: "100%", fontSize: 15 }}
            onClick={() => { if (amount) { setPaymentData({ phone: selected.name + " Bill", operator: { name: selected.name, color: "#00E87A", logo: selected.icon }, plan: null, amount: parseInt(amount) }); setView("payment"); } }}>
            Pay ₹{amount || "—"} with Crypto →
          </button>
        </div>
      )}
    </div>
  );
};

// ─── USER DASHBOARD ─────────────────────────────────────────────────────────────
const Dashboard = ({ setView }) => {
  const walletBalance = { INR: 3420, BTC: 0.0012, USDT: 41.20 };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, letterSpacing: 2 }}>MY DASHBOARD</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Welcome back, Sarath</p>
        </div>
        <button className="btn-primary" onClick={() => setView("recharge")}>+ New Recharge</button>
      </div>

      {/* Wallet cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 32 }}>
        <div style={{
          background: "linear-gradient(135deg, #00E87A22 0%, var(--bg-surface) 60%)",
          border: "1px solid rgba(0,232,122,0.2)", borderRadius: 16, padding: 24
        }}>
          <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Wallet Balance</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 36, color: "var(--jade)", marginBottom: 4 }}>₹{walletBalance.INR.toLocaleString()}</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>+ {walletBalance.USDT} USDT · {walletBalance.BTC} BTC</div>
          <button className="btn-secondary" style={{ marginTop: 14, fontSize: 12, padding: "8px 14px" }}>+ Deposit Crypto</button>
        </div>

        {[
          { label: "Total Spent",      value: "₹12,840", sub: "This month" },
          { label: "Recharges Done",   value: "47",       sub: "All time" },
          { label: "Referral Cashback",value: "₹340",     sub: "Pending payout" },
        ].map(s => (
          <div key={s.label} style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 32, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div style={{ background: "var(--bg-surface)", borderRadius: 16, border: "1px solid var(--border-subtle)", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontWeight: 700, fontSize: 16 }}>Recent Transactions</h3>
          <button className="btn-secondary" style={{ fontSize: 12, padding: "6px 12px" }}>View All</button>
        </div>
        <div>
          {TRANSACTIONS.map((tx, i) => (
            <div key={tx.id} style={{
              display: "flex", alignItems: "center", gap: 16, padding: "14px 24px",
              borderBottom: i < TRANSACTIONS.length - 1 ? "1px solid var(--border-subtle)" : "none",
              transition: "background 0.1s ease"
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                background: "var(--bg-elevated)", fontSize: 18, flexShrink: 0
              }}>
                {tx.type === "recharge" ? "📱" : tx.type === "gift" ? "🎁" : "⚡"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{tx.number}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{tx.operator} · {tx.time}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 14 }}>₹{tx.amount}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{tx.crypto}</div>
              </div>
              <div style={{ minWidth: 90, textAlign: "right" }}>
                <span className={`status status-${tx.status}`}>
                  {tx.status === "success" ? "✓ " : tx.status === "pending" ? "⟳ " : "✗ "}
                  {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)", minWidth: 80, textAlign: "right" }}>{tx.id}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ────────────────────────────────────────────────────────────
const AdminDashboard = ({ setView }) => {
  const [adminTab, setAdminTab] = useState("overview");
  const maxBar = Math.max(...CHART_DATA);

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 60px)" }}>
      {/* Sidebar */}
      <div className="sidebar">
        <div style={{ marginBottom: 24, padding: "0 4px" }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "var(--text-muted)", marginBottom: 8 }}>Admin Panel</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--amber)" }}>● LIVE SYSTEM</div>
        </div>
        {[
          { id: "overview",   icon: "◈", label: "Overview" },
          { id: "txns",       icon: "↔", label: "Transactions" },
          { id: "users",      icon: "◎", label: "Users" },
          { id: "operators",  icon: "📡", label: "Operators" },
          { id: "margins",    icon: "⚙", label: "Margins" },
          { id: "fraud",      icon: "🛡", label: "Fraud Alerts" },
        ].map(item => (
          <div key={item.id} className={`nav-item ${adminTab === item.id ? "active" : ""}`} onClick={() => setAdminTab(item.id)}>
            <span>{item.icon}</span> {item.label}
          </div>
        ))}
        <div style={{ marginTop: "auto", padding: "12px 4px", borderTop: "1px solid var(--border-subtle)" }}>
          <button className="btn-secondary" style={{ width: "100%", fontSize: 12 }} onClick={() => setView("landing")}>← Exit Admin</button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 32, overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, letterSpacing: 2 }}>ADMIN OVERVIEW</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>Last updated: {new Date().toLocaleTimeString()}</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="status status-success">● All Systems Operational</span>
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          {ADMIN_STATS.map((stat, i) => (
            <div key={i} className={`animate-fadeUp`} style={{ animationDelay: `${i * 0.07}s`,
              background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: 14, padding: "20px 22px"
            }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{stat.label}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 30, letterSpacing: 1, marginBottom: 6 }}>{stat.value}</div>
              <span style={{
                fontSize: 12, fontWeight: 600, fontFamily: "var(--font-mono)",
                color: stat.up ? "var(--jade)" : "var(--red)"
              }}>{stat.change} vs last week</span>
            </div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div style={{ background: "var(--bg-surface)", borderRadius: 16, border: "1px solid var(--border-subtle)", padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16 }}>Revenue (Last 15 Days)</h3>
            <div style={{ display: "flex", gap: 8 }}>
              {["7D", "15D", "1M", "3M"].map(p => (
                <button key={p} className="btn-secondary" style={{ fontSize: 11, padding: "4px 10px", background: p === "15D" ? "var(--jade-dim)" : "transparent", borderColor: p === "15D" ? "var(--jade)" : "var(--border-subtle)", color: p === "15D" ? "var(--jade)" : "var(--text-secondary)" }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140 }}>
            {CHART_DATA.map((val, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div className="chart-bar" style={{ width: "100%", height: `${(val / maxBar) * 120}px` }} title={`₹${(val * 8000).toLocaleString()}`} />
                <span style={{ fontSize: 9, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{i + 14}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Transactions */}
        <div style={{ background: "var(--bg-surface)", borderRadius: 16, border: "1px solid var(--border-subtle)", overflow: "hidden" }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between" }}>
            <h3 style={{ fontWeight: 700, fontSize: 16 }}>Live Transactions</h3>
            <span className="status status-processing" style={{ animation: "pulse-jade 2s infinite" }}>● Live</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--bg-elevated)" }}>
                {["Order ID", "Number", "Operator", "Amount", "Crypto", "Status", "Time"].map(h => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "var(--text-muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TRANSACTIONS.map((tx, i) => (
                <tr key={tx.id} style={{ borderTop: "1px solid var(--border-subtle)", transition: "background 0.1s ease" }}>
                  <td style={{ padding: "12px 16px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--jade)" }}>{tx.id}</td>
                  <td style={{ padding: "12px 16px" }}>{tx.number}</td>
                  <td style={{ padding: "12px 16px", color: "var(--text-secondary)" }}>{tx.operator}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "var(--font-mono)", fontWeight: 700 }}>₹{tx.amount}</td>
                  <td style={{ padding: "12px 16px" }}><span className="crypto-badge">{tx.crypto}</span></td>
                  <td style={{ padding: "12px 16px" }}><span className={`status status-${tx.status}`}>{tx.status}</span></td>
                  <td style={{ padding: "12px 16px", color: "var(--text-muted)", fontSize: 12 }}>{tx.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Margin Config */}
        <div style={{ background: "var(--bg-surface)", borderRadius: 16, border: "1px solid var(--border-subtle)", padding: 24, marginTop: 24 }}>
          <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>⚙ Margin Configuration</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
            {[
              { label: "Mobile Recharge Margin", val: "3.5%" },
              { label: "Gift Card Margin",        val: "5.0%" },
              { label: "Bill Payment Margin",     val: "2.0%" },
              { label: "Crypto Spread",           val: "1.2%" },
            ].map(m => (
              <div key={m.label} style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>{m.label}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input className="input-field" style={{ flex: 1, padding: "8px 12px", fontSize: 14, fontFamily: "var(--font-mono)" }} defaultValue={m.val} />
                  <button className="btn-primary" style={{ padding: "8px 14px", fontSize: 13, animation: "none" }}>Save</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView]             = useState("landing");
  const [paymentData, setPaymentData] = useState(null);
  const [isAdmin, setIsAdmin]        = useState(false);

  const renderView = () => {
    switch (view) {
      case "landing":   return <LandingPage    setView={setView} />;
      case "recharge":  return <RechargePage   setView={setView} setPaymentData={setPaymentData} />;
      case "payment":   return <PaymentPage    paymentData={paymentData} setView={setView} />;
      case "giftcards": return <GiftCardsPage  setView={setView} setPaymentData={setPaymentData} />;
      case "bills":     return <BillsPage      setView={setView} setPaymentData={setPaymentData} />;
      case "dashboard": return <Dashboard      setView={setView} />;
      case "admin":     return <AdminDashboard setView={setView} />;
      default:          return <LandingPage    setView={setView} />;
    }
  };

  return (
    <>
      <style>{FONTS + CSS}</style>
      <div className="noise" style={{ background: "var(--bg-void)", minHeight: "100vh" }}>
        <TopNav currentView={view} setView={setView} isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        <main key={view} className="animate-fadeIn">
          {renderView()}
        </main>
        {/* Footer */}
        {!["admin"].includes(view) && (
          <footer style={{
            padding: "28px 24px", borderTop: "1px solid var(--border-subtle)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            background: "var(--bg-surface)", flexWrap: "wrap", gap: 12
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 16, letterSpacing: 2, color: "var(--jade)" }}>⚡ CRYPTOPAY</span>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Global Crypto Recharge Platform</span>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {["Privacy", "Terms", "Support", "API Docs", "Status"].map(l => (
                <span key={l} style={{ fontSize: 12, color: "var(--text-muted)", cursor: "pointer" }}>{l}</span>
              ))}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>
              v1.0.0 · 🔒 SSL · BBPS Certified
            </div>
          </footer>
        )}
      </div>
    </>
  );
}
