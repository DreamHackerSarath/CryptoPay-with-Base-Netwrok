import { useState, useEffect, useCallback, useRef, useMemo } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────────────────────────────────────
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    :root{
      --bg:#04080F;
      --s0:#070D1A;
      --s1:#0A1224;
      --s2:#0E1830;
      --s3:#12203C;
      --border:#1C2E4A;
      --border2:#243B5E;
      --text:#E8EDF5;
      --muted:#5B7499;
      --dim:#2A3F5F;
      --pp:#0070BA;    --pp2:#003087;    --pp-glow:rgba(0,112,186,0.3);
      --rp:#2EB87E;    --rp2:#1A7A54;    --rp-glow:rgba(46,184,126,0.3);
      --crypto:#8B5CF6; --crypto2:#5B21B6; --crypto-glow:rgba(139,92,246,0.3);
      --gold:#F59E0B;  --gold2:#B45309;
      --green:#10B981; --green-dim:rgba(16,185,129,0.12);
      --red:#EF4444;   --red-dim:rgba(239,68,68,0.12);
      --blue:#3B82F6;  --blue-dim:rgba(59,130,246,0.1);
      --amber:#F59E0B; --amber-dim:rgba(245,158,11,0.12);
    }
    body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;overflow:hidden;}
    .syne{font-family:'Syne',sans-serif;}
    .mono{font-family:'DM Mono',monospace;}
    ::-webkit-scrollbar{width:4px;height:4px;}
    ::-webkit-scrollbar-track{background:var(--s0);}
    ::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px;}
    input,select,textarea{font-family:'DM Sans',sans-serif;background:var(--s1);color:var(--text);border:1px solid var(--border2);border-radius:8px;padding:10px 14px;font-size:13px;outline:none;transition:border 0.2s,box-shadow 0.2s;width:100%;}
    input:focus,select:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(59,130,246,0.1);}
    select option{background:var(--s2);}
    button{cursor:pointer;font-family:'DM Sans',sans-serif;}
    table{width:100%;border-collapse:collapse;font-size:12px;}
    th{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:0.8px;color:var(--muted);padding:10px 14px;border-bottom:1px solid var(--border);text-align:left;white-space:nowrap;text-transform:uppercase;}
    td{padding:10px 14px;border-bottom:1px solid rgba(28,46,74,0.5);font-size:12px;color:var(--text);white-space:nowrap;}
    tr:hover td{background:rgba(255,255,255,0.015);}
    @keyframes fadeUp{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}
    @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.3;}}
    @keyframes spin{to{transform:rotate(360deg);}}
    @keyframes shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}
    @keyframes countUp{from{transform:translateY(20px);opacity:0;}to{transform:translateY(0);opacity:1;}}
    @keyframes borderFlow{0%{stroke-dashoffset:1000;}100%{stroke-dashoffset:0;}}
    @keyframes cryptoPulse{0%,100%{box-shadow:0 0 0 0 var(--crypto-glow);}50%{box-shadow:0 0 0 12px transparent;}}
    .fade-up{animation:fadeUp 0.35s ease both;}
    .spin{animation:spin 1s linear infinite;}
    .shimmer-bg{background:linear-gradient(90deg,var(--s1) 25%,var(--s2) 50%,var(--s1) 75%);background-size:200% 100%;animation:shimmer 1.5s infinite;}
    .card{background:var(--s1);border:1px solid var(--border);border-radius:12px;padding:20px;}
    .card2{background:var(--s2);border:1px solid var(--border2);border-radius:10px;padding:16px;}
    .dot-live{width:6px;height:6px;border-radius:50%;background:var(--green);animation:pulse 1.5s infinite;display:inline-block;}
    .badge{display:inline-flex;align-items:center;gap:4px;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;padding:3px 8px;border-radius:5px;letter-spacing:0.4px;}
    .badge-green{background:var(--green-dim);color:var(--green);border:1px solid rgba(16,185,129,0.2);}
    .badge-red{background:var(--red-dim);color:var(--red);border:1px solid rgba(239,68,68,0.2);}
    .badge-amber{background:var(--amber-dim);color:var(--amber);border:1px solid rgba(245,158,11,0.2);}
    .badge-blue{background:var(--blue-dim);color:var(--blue);border:1px solid rgba(59,130,246,0.2);}
    .badge-pp{background:rgba(0,112,186,0.12);color:#4DA8E8;border:1px solid rgba(0,112,186,0.25);}
    .badge-rp{background:rgba(46,184,126,0.12);color:var(--rp);border:1px solid rgba(46,184,126,0.25);}
    .badge-crypto{background:rgba(139,92,246,0.12);color:#A78BFA;border:1px solid rgba(139,92,246,0.25);}
    .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:'Syne',sans-serif;font-weight:700;font-size:13px;letter-spacing:0.3px;padding:10px 20px;border-radius:8px;border:none;transition:all 0.2s;}
    .btn-primary{background:var(--blue);color:#fff;} .btn-primary:hover{background:#2563EB;box-shadow:0 0 20px rgba(59,130,246,0.4);}
    .btn-ghost{background:transparent;color:var(--muted);border:1px solid var(--border2);} .btn-ghost:hover{color:var(--text);border-color:var(--text);}
    .btn-danger{background:var(--red-dim);color:var(--red);border:1px solid rgba(239,68,68,0.25);} .btn-danger:hover{background:var(--red);color:#fff;}
    .btn-pp{background:var(--pp);color:#fff;} .btn-pp:hover{background:var(--pp2);box-shadow:0 0 24px var(--pp-glow);}
    .btn-rp{background:var(--rp);color:#fff;} .btn-rp:hover{background:var(--rp2);box-shadow:0 0 24px var(--rp-glow);}
    .btn-crypto{background:var(--crypto);color:#fff;} .btn-crypto:hover{background:var(--crypto2);box-shadow:0 0 24px var(--crypto-glow);}
    .btn-sm{padding:6px 14px;font-size:11px;border-radius:6px;}
    input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
  `}</style>
);

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS / MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────
const PLANS = [
  {
    id: "free", name: "Free", monthlyPrice: 0, yearlyPrice: 0,
    desc: "Get started with core features",
    color: "var(--muted)", colorHex: "#5B7499",
    features: [
      { t: "Option chain view", ok: true },
      { t: "3-leg strategy builder", ok: true },
      { t: "10 prebuilt strategies", ok: true },
      { t: "Basic Greeks table", ok: true },
      { t: "Historical backtesting", ok: false },
      { t: "Paper trading", ok: false },
      { t: "IV Skew & Max Pain", ok: false },
      { t: "Crypto options (BTC/ETH)", ok: false },
      { t: "Basket order execution", ok: false },
      { t: "API access", ok: false },
    ]
  },
  {
    id: "pro", name: "Pro", monthlyPrice: 999, yearlyPrice: 799,
    desc: "For active retail traders", badge: "MOST POPULAR",
    color: "var(--blue)", colorHex: "#3B82F6",
    features: [
      { t: "Everything in Free", ok: true },
      { t: "Unlimited strategy legs", ok: true },
      { t: "45+ prebuilt strategies", ok: true },
      { t: "Full backtesting (1 year)", ok: true },
      { t: "Paper trading portfolio", ok: true },
      { t: "IV Skew & Max Pain analytics", ok: true },
      { t: "20 price alerts", ok: true },
      { t: "Crypto options (BTC/ETH)", ok: false },
      { t: "Basket order execution", ok: false },
      { t: "API access", ok: false },
    ]
  },
  {
    id: "elite", name: "Elite", monthlyPrice: 2499, yearlyPrice: 1999,
    desc: "For professional traders", badge: "BEST VALUE",
    color: "#8B5CF6", colorHex: "#8B5CF6",
    features: [
      { t: "Everything in Pro", ok: true },
      { t: "Crypto options (BTC/ETH)", ok: true },
      { t: "Basket order execution", ok: true },
      { t: "3-year historical data", ok: true },
      { t: "Advanced OI analytics", ok: true },
      { t: "Unlimited price alerts", ok: true },
      { t: "Priority support", ok: true },
      { t: "API access", ok: false },
      { t: "Team workspace", ok: false },
      { t: "White-label option", ok: false },
    ]
  },
  {
    id: "enterprise", name: "Enterprise", monthlyPrice: 4999, yearlyPrice: 3999,
    desc: "For prop desks & advisory firms",
    color: "var(--gold)", colorHex: "#F59E0B",
    features: [
      { t: "Everything in Elite", ok: true },
      { t: "10 team members", ok: true },
      { t: "Full REST + WebSocket API", ok: true },
      { t: "Custom analytics exports", ok: true },
      { t: "Dedicated onboarding", ok: true },
      { t: "SLA 99.9% uptime", ok: true },
      { t: "White-label option", ok: true },
      { t: "Custom integrations", ok: true },
      { t: "Audit logs (180 days)", ok: true },
      { t: "Compliance reporting", ok: true },
    ]
  },
];

const MOCK_PAYMENTS = [
  { id:"pay_001", user:"Arjun Mehta", email:"arjun@trading.in", plan:"Pro", amount:"₹999", gateway:"razorpay", status:"active", date:"2026-02-01", txId:"rzp_01HXYZ", country:"IN" },
  { id:"pay_002", user:"Sarah Chen", email:"sarah@finance.com", plan:"Elite", amount:"$29.99", gateway:"paypal", status:"active", date:"2026-01-28", txId:"I-BW452GLLEP1G", country:"US" },
  { id:"pay_003", user:"0xAb34..f291", email:"crypto@defi.xyz", plan:"Pro", amount:"11.99 USDC", gateway:"crypto", status:"confirmed", date:"2026-02-10", txId:"0xfe3...a812", country:"–" },
  { id:"pay_004", user:"Rohit Sharma", email:"rohit@nse.in", plan:"Enterprise", amount:"₹4999", gateway:"razorpay", status:"active", date:"2026-02-05", txId:"rzp_02HABC", country:"IN" },
  { id:"pay_005", user:"James Walker", email:"james@hedgeco.io", plan:"Pro", amount:"$9.99", gateway:"paypal", status:"cancelled", date:"2026-01-15", txId:"I-XKPL2093", country:"UK" },
  { id:"pay_006", user:"0xDe92..b341", email:"anon@wallet.eth", plan:"Elite", amount:"23.99 USDC", gateway:"crypto", status:"pending", date:"2026-02-12", txId:"0xd9a...1c22", country:"–" },
  { id:"pay_007", user:"Priya Nair", email:"priya@zerodha.com", plan:"Pro", amount:"₹799", gateway:"razorpay", status:"active", date:"2026-02-08", txId:"rzp_03HABC", country:"IN" },
  { id:"pay_008", user:"Marcus DeLeon", email:"m.deleon@fund.com", plan:"Enterprise", amount:"$39.99", gateway:"paypal", status:"active", date:"2026-01-20", txId:"I-5RGHPZ8L", country:"MX" },
];

const MOCK_WEBHOOKS = [
  { id:"wh_001", time:"14:32:07", gateway:"razorpay", event:"payment.captured", status:"processed", payload:'{"entity":"payment","id":"rzp_01HX"}', duration:"42ms" },
  { id:"wh_002", time:"14:28:51", gateway:"paypal", event:"BILLING.SUBSCRIPTION.ACTIVATED", status:"processed", payload:'{"resource":{"id":"I-BW452"}}', duration:"61ms" },
  { id:"wh_003", time:"14:20:14", gateway:"crypto", event:"transfer.confirmed", status:"processed", payload:'{"tx":"0xfe3a..","confirmations":5}', duration:"88ms" },
  { id:"wh_004", time:"13:55:39", gateway:"razorpay", event:"subscription.activated", status:"processed", payload:'{"subscription_id":"sub_XZ"}', duration:"39ms" },
  { id:"wh_005", time:"13:41:02", gateway:"paypal", event:"PAYMENT.SALE.COMPLETED", status:"failed", payload:'{"sale":{"id":"8B679","state":"completed"}}', duration:"—" },
  { id:"wh_006", time:"13:30:18", gateway:"crypto", event:"transfer.pending", status:"processed", payload:'{"tx":"0xd9a1..","confirmations":2}', duration:"55ms" },
];

const rand = (a,b) => a + Math.random()*(b-a);
const fmt = n => n.toLocaleString("en-IN");
const shortAddr = a => `${a.slice(0,6)}...${a.slice(-4)}`;

// ─────────────────────────────────────────────────────────────────────────────
// SHARED PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
const Label = ({children}) => (
  <div className="syne" style={{fontSize:10,fontWeight:700,letterSpacing:"0.7px",color:"var(--muted)",marginBottom:6,textTransform:"uppercase"}}>{children}</div>
);

const StatCard = ({label,value,sub,color,icon,trend}) => (
  <div className="card fade-up" style={{display:"flex",flexDirection:"column",gap:8,position:"relative",overflow:"hidden"}}>
    <div style={{position:"absolute",top:0,right:0,width:60,height:60,borderRadius:"0 12px 0 60px",background:`${color}09`}}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <span className="syne" style={{fontSize:10,fontWeight:700,letterSpacing:"0.7px",color:"var(--muted)",textTransform:"uppercase"}}>{label}</span>
      {icon && <span style={{fontSize:18,opacity:0.7}}>{icon}</span>}
    </div>
    <div className="mono syne" style={{fontSize:24,fontWeight:700,color:color||"var(--text)"}}>{value}</div>
    {sub && <div style={{fontSize:11,color:"var(--muted)"}}>{sub}</div>}
    {trend && <div style={{fontSize:10,color:trend>0?"var(--green)":"var(--red)",fontFamily:"DM Mono"}}>{trend>0?`↑ +${trend}%`:`↓ ${trend}%`} vs last month</div>}
  </div>
);

const SectionHeader = ({title,sub,right,back,onBack}) => (
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:20}}>
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      {back && <button onClick={onBack} className="btn btn-ghost btn-sm">← Back</button>}
      <div>
        <h2 className="syne" style={{fontSize:20,fontWeight:800,letterSpacing:"-0.3px"}}>{title}</h2>
        {sub && <p style={{fontSize:12,color:"var(--muted)",marginTop:3}}>{sub}</p>}
      </div>
    </div>
    {right}
  </div>
);

const GatewayBadge = ({gw}) => {
  const map = {
    paypal: { cls:"badge-pp", label:"PayPal", icon:"🅿" },
    razorpay: { cls:"badge-rp", label:"Razorpay", icon:"₹" },
    crypto: { cls:"badge-crypto", label:"Crypto", icon:"◈" },
  };
  const g = map[gw] || {cls:"badge-blue",label:gw,icon:"•"};
  return <span className={`badge ${g.cls}`}>{g.icon} {g.label}</span>;
};

const StatusBadge = ({s}) => {
  const map = {
    active:{cls:"badge-green",l:"Active"},confirmed:{cls:"badge-green",l:"Confirmed"},
    pending:{cls:"badge-amber",l:"Pending"},failed:{cls:"badge-red",l:"Failed"},
    cancelled:{cls:"badge-red",l:"Cancelled"},processed:{cls:"badge-green",l:"Processed"},
    expired:{cls:"badge-amber",l:"Expired"},trial:{cls:"badge-blue",l:"Trial"},
  };
  const m = map[s]||{cls:"badge-blue",l:s};
  return <span className={`badge ${m.cls}`}>{m.l}</span>;
};

const Divider = ({label}) => (
  <div style={{display:"flex",alignItems:"center",gap:12,margin:"16px 0"}}>
    <div style={{flex:1,height:1,background:"var(--border)"}}/>
    {label && <span style={{fontSize:11,color:"var(--muted)",fontFamily:"DM Mono"}}>{label}</span>}
    <div style={{flex:1,height:1,background:"var(--border)"}}/>
  </div>
);

const ProgressBar = ({pct,color="var(--blue)"}) => (
  <div style={{height:4,background:"var(--s3)",borderRadius:2,overflow:"hidden"}}>
    <div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:2,transition:"width 0.4s ease"}}/>
  </div>
);

const CopyBtn = ({text}) => {
  const [copied,setCopied] = useState(false);
  return (
    <button onClick={()=>{setCopied(true);setTimeout(()=>setCopied(false),1500);}} className="btn btn-ghost btn-sm"
      style={{fontSize:11,padding:"4px 10px"}}>
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
};

const Spinner = ({size=16,color="var(--blue)"}) => (
  <div style={{width:size,height:size,border:`2px solid rgba(255,255,255,0.1)`,borderTopColor:color,borderRadius:"50%"}} className="spin"/>
);

// ─────────────────────────────────────────────────────────────────────────────
// PRICING PAGE
// ─────────────────────────────────────────────────────────────────────────────
function PricingPage({onSelectPlan, userCountry="IN"}) {
  const [billing, setBilling] = useState("monthly");
  const [hovered, setHovered] = useState(null);

  const getPrice = (plan) => {
    if (plan.id === "free") return "₹0";
    const p = billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
    return userCountry === "IN" ? `₹${p.toLocaleString()}` : `$${(p/83).toFixed(0)}`;
  };
  const getPeriod = () => billing === "monthly" ? "/mo" : "/mo (billed yearly)";
  const getSaving = (plan) => {
    if (!plan.monthlyPrice) return null;
    const saved = (plan.monthlyPrice - plan.yearlyPrice) * 12;
    return userCountry === "IN" ? `Save ₹${saved.toLocaleString()}/yr` : `Save $${Math.round(saved/83)}/yr`;
  };

  return (
    <div className="fade-up" style={{maxWidth:1100,margin:"0 auto"}}>
      {/* Hero */}
      <div style={{textAlign:"center",marginBottom:40,paddingTop:16}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"var(--blue-dim)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:20,padding:"4px 14px",marginBottom:16}}>
          <span className="dot-live"/>
          <span className="syne" style={{fontSize:11,fontWeight:700,color:"var(--blue)",letterSpacing:"0.5px"}}>LIVE PAYMENTS ACTIVE</span>
        </div>
        <h1 className="syne" style={{fontSize:36,fontWeight:800,letterSpacing:"-1px",marginBottom:12}}>
          Simple, transparent pricing
        </h1>
        <p style={{fontSize:15,color:"var(--muted)",maxWidth:480,margin:"0 auto"}}>
          Pay with PayPal, Razorpay, or USDC on Polygon. Cancel anytime. No hidden fees.
        </p>

        {/* Billing Toggle */}
        <div style={{display:"inline-flex",alignItems:"center",gap:0,background:"var(--s2)",border:"1px solid var(--border2)",borderRadius:10,padding:3,marginTop:20}}>
          {["monthly","yearly"].map(b=>(
            <button key={b} onClick={()=>setBilling(b)} className="syne"
              style={{padding:"7px 20px",borderRadius:7,border:"none",fontWeight:700,fontSize:12,letterSpacing:"0.4px",
                background:billing===b?"var(--blue)":"transparent",
                color:billing===b?"#fff":"var(--muted)",transition:"all 0.2s"}}>
              {b.charAt(0).toUpperCase()+b.slice(1)}
              {b==="yearly" && <span style={{marginLeft:6,fontSize:9,background:"var(--green-dim)",color:"var(--green)",padding:"1px 5px",borderRadius:3}}>20% OFF</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Plan Cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:40}}>
        {PLANS.map((plan,i) => {
          const isHovered = hovered===plan.id;
          const isPop = plan.id==="pro";
          return (
            <div key={plan.id} onMouseEnter={()=>setHovered(plan.id)} onMouseLeave={()=>setHovered(null)}
              style={{background:"var(--s1)",border:`2px solid ${isHovered||isPop?plan.color:"var(--border)"}`,borderRadius:16,padding:24,
                display:"flex",flexDirection:"column",gap:0,position:"relative",overflow:"hidden",cursor:"pointer",
                transition:"all 0.25s",transform:isHovered?"translateY(-4px)":"translateY(0)",
                boxShadow:isHovered?`0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px ${plan.color}20`:"none",
                animation:`fadeUp 0.4s ease ${i*0.08}s both`}}>
              
              {/* Glow BG */}
              <div style={{position:"absolute",top:-40,right:-40,width:120,height:120,borderRadius:"50%",background:`${plan.color}10`,filter:"blur(30px)",pointerEvents:"none"}}/>

              {/* Badge */}
              {plan.badge && (
                <div style={{position:"absolute",top:16,right:16}}>
                  <span className="syne" style={{fontSize:9,fontWeight:800,padding:"3px 8px",borderRadius:4,background:plan.color,color:"#000",letterSpacing:"0.6px"}}>{plan.badge}</span>
                </div>
              )}

              <div className="syne" style={{fontSize:18,fontWeight:800,color:plan.color,marginBottom:4}}>{plan.name}</div>
              <div style={{fontSize:11,color:"var(--muted)",marginBottom:16}}>{plan.desc}</div>

              {/* Price */}
              <div style={{marginBottom:4}}>
                <span className="syne mono" style={{fontSize:32,fontWeight:800,color:"var(--text)"}}>{getPrice(plan)}</span>
                <span style={{fontSize:12,color:"var(--muted)",marginLeft:4}}>{plan.id!=="free"&&getPeriod()}</span>
              </div>
              {billing==="yearly" && plan.monthlyPrice>0 && (
                <div style={{fontSize:11,color:"var(--green)",marginBottom:16}}>{getSaving(plan)}</div>
              )}
              {(!billing||plan.id==="free") && <div style={{marginBottom:16}}/>}

              {/* Trial badge */}
              {plan.id==="pro"&&<div style={{marginBottom:12,fontSize:11,color:"var(--blue)"}}>✦ 14-day free trial included</div>}

              {/* CTA */}
              <button onClick={()=>onSelectPlan(plan,billing)} className="btn syne"
                style={{width:"100%",marginBottom:16,background:plan.id==="free"?"transparent":plan.color,
                  color:plan.id==="free"?"var(--muted)":"#000",
                  border:plan.id==="free"?"1px solid var(--border2)":"none",
                  padding:"11px",borderRadius:8,fontWeight:700,fontSize:13,letterSpacing:"0.3px",transition:"all 0.2s",
                  boxShadow:isHovered&&plan.id!=="free"?`0 0 20px ${plan.color}50`:"none"}}>
                {plan.id==="free"?"Get Started Free":plan.id==="pro"?"Start Free Trial":"Upgrade Now"}
              </button>

              <Divider/>

              {/* Features */}
              <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:4}}>
                {plan.features.map((f,j)=>(
                  <div key={j} style={{display:"flex",alignItems:"center",gap:8,opacity:f.ok?1:0.35}}>
                    <span style={{fontSize:12,color:f.ok?plan.color:"var(--dim)",flexShrink:0}}>{f.ok?"✓":"✕"}</span>
                    <span style={{fontSize:11,color:f.ok?"var(--muted)":"var(--dim)"}}>{f.t}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Methods Banner */}
      <div className="card" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <div>
          <div className="syne" style={{fontWeight:700,fontSize:13}}>Accepted Payment Methods</div>
          <div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>Auto-detects your region — Razorpay for India, PayPal globally</div>
        </div>
        <div style={{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
          {[
            {icon:"🅿",label:"PayPal",sub:"Cards, Bank, PayPal Balance",color:"var(--pp)"},
            {icon:"₹",label:"Razorpay",sub:"UPI, Cards, Netbanking, Wallets",color:"var(--rp)"},
            {icon:"◈",label:"USDC on Polygon",sub:"Crypto, DeFi wallets, MetaMask",color:"var(--crypto)"},
          ].map(g=>(
            <div key={g.label} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:"var(--s2)",border:`1px solid ${g.color}30`,borderRadius:8}}>
              <span style={{fontSize:20,color:g.color}}>{g.icon}</span>
              <div><div className="syne" style={{fontSize:12,fontWeight:700,color:g.color}}>{g.label}</div>
                <div style={{fontSize:10,color:"var(--muted)"}}>{g.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CHECKOUT FLOW
// ─────────────────────────────────────────────────────────────────────────────
function CheckoutPage({plan, billing, userCountry, onBack, onSuccess}) {
  const [method, setMethod] = useState(userCountry==="IN"?"razorpay":"paypal");
  const [stage, setStage] = useState("select"); // select | form | processing | success | failed
  const [form, setForm] = useState({name:"",email:"",phone:"",gstin:""});
  const [cryptoStage, setCryptoStage] = useState("generate"); // generate | waiting | confirming | done
  const [confirmations, setConfirmations] = useState(0);
  const [txHash] = useState("0x"+Math.random().toString(16).slice(2,18)+"a4f3e8b2c7d1");
  const [walletAddr] = useState("0xA1B2C3D4E5F6789012345678901234567890abcd");
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);

  const priceINR = billing==="monthly"?plan.monthlyPrice:plan.yearlyPrice;
  const priceUSD = (priceINR/83).toFixed(2);
  const priceUSDC = ((priceINR/83) * 1.02).toFixed(2); // slight markup for gas

  const METHODS = [
    { id:"razorpay", label:"Razorpay", sub:"UPI · Cards · Netbanking · Wallets", icon:"₹", color:"var(--rp)", recommended: userCountry==="IN" },
    { id:"paypal", label:"PayPal", sub:"Cards · Bank Transfer · PayPal Balance", icon:"🅿", color:"var(--pp)", recommended: userCountry!=="IN" },
    { id:"crypto", label:"USDC on Polygon", sub:"MetaMask · WalletConnect · Any Web3 wallet", icon:"◈", color:"var(--crypto)", recommended: false },
  ];

  const simulatePayment = () => {
    setStage("processing");
    let p = 0;
    timerRef.current = setInterval(() => {
      p += Math.random()*18+4;
      setProgress(Math.min(p,95));
      if(p>=95){clearInterval(timerRef.current);setTimeout(()=>{setProgress(100);setTimeout(()=>setStage("success"),400);},600);}
    },220);
  };

  const simulateCrypto = () => {
    setCryptoStage("waiting");
    let conf=0;
    const iv = setInterval(()=>{
      conf++;
      setConfirmations(conf);
      if(conf===1) setCryptoStage("confirming");
      if(conf>=5){clearInterval(iv);setCryptoStage("done");setTimeout(()=>setStage("success"),800);}
    },1200);
  };

  useEffect(()=>()=>{clearInterval(timerRef.current);},[]);

  if(stage==="success") return (
    <div className="fade-up" style={{maxWidth:480,margin:"60px auto",textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:"50%",background:"var(--green-dim)",border:"2px solid var(--green)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,margin:"0 auto 20px"}}>✓</div>
      <h2 className="syne" style={{fontSize:28,fontWeight:800,marginBottom:8}}>Payment Successful!</h2>
      <p style={{fontSize:13,color:"var(--muted)",marginBottom:24}}>Your <strong style={{color:"var(--text)"}}>{plan.name}</strong> subscription is now active.</p>
      <div className="card2" style={{textAlign:"left",marginBottom:20}}>
        {[
          {l:"Plan",v:`${plan.name} (${billing})`},
          {l:"Amount",v:method==="crypto"?`${priceUSDC} USDC`:method==="razorpay"?`₹${priceINR}`:` $${priceUSD}`},
          {l:"Gateway",v:method==="razorpay"?"Razorpay":method==="paypal"?"PayPal":"Polygon USDC"},
          {l:"Status",v:"Active"},
          method==="crypto"&&{l:"Tx Hash",v:shortAddr(txHash)},
          {l:"Next billing",v: new Date(Date.now()+30*86400000).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})},
        ].filter(Boolean).map((r,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid var(--border)",fontSize:12}}>
            <span style={{color:"var(--muted)"}}>{r.l}</span>
            <span className="mono" style={{color:"var(--text)",fontSize:11}}>{r.v}</span>
          </div>
        ))}
      </div>
      <button className="btn btn-primary" style={{width:"100%"}} onClick={onSuccess}>Go to Dashboard →</button>
    </div>
  );

  if(stage==="processing") return (
    <div className="fade-up" style={{maxWidth:440,margin:"80px auto",textAlign:"center"}}>
      <div style={{marginBottom:28}}>
        <Spinner size={48} color={method==="razorpay"?"var(--rp)":method==="paypal"?"#4DA8E8":"var(--crypto)"}/>
      </div>
      <h3 className="syne" style={{fontSize:22,fontWeight:700,marginBottom:8}}>
        {method==="paypal"?"Connecting to PayPal…":method==="razorpay"?"Processing payment…":"Verifying on-chain…"}
      </h3>
      <p style={{fontSize:12,color:"var(--muted)",marginBottom:24}}>Please do not close this window</p>
      <ProgressBar pct={progress} color={method==="razorpay"?"var(--rp)":method==="paypal"?"var(--pp)":"var(--crypto)"}/>
      <div style={{marginTop:12,fontSize:11,color:"var(--muted)",fontFamily:"DM Mono"}}>{Math.round(progress)}% complete</div>
    </div>
  );

  return (
    <div className="fade-up" style={{maxWidth:860,margin:"0 auto"}}>
      <SectionHeader title="Complete Your Purchase" sub={`${plan.name} plan · ${billing} billing`} back onBack={onBack}/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:20}}>
        {/* Left: Method + Form */}
        <div style={{display:"flex",flexDirection:"column",gap:16}}>

          {/* Payment Method Selection */}
          <div className="card">
            <Label>Payment Method</Label>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:8}}>
              {METHODS.map(m=>(
                <label key={m.id} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",
                  border:`2px solid ${method===m.id?m.color:"var(--border)"}`,borderRadius:10,cursor:"pointer",
                  background:method===m.id?`${m.color}08`:"transparent",transition:"all 0.15s"}}>
                  <input type="radio" name="method" value={m.id} checked={method===m.id} onChange={()=>setMethod(m.id)} style={{width:"auto",accentColor:m.color}}/>
                  <span style={{fontSize:22,color:m.color}}>{m.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span className="syne" style={{fontWeight:700,fontSize:13,color:method===m.id?m.color:"var(--text)"}}>{m.label}</span>
                      {m.recommended && <span style={{fontSize:9,background:`${m.color}20`,color:m.color,padding:"2px 6px",borderRadius:3,fontFamily:"Syne",fontWeight:700}}>RECOMMENDED</span>}
                    </div>
                    <div style={{fontSize:11,color:"var(--muted)",marginTop:1}}>{m.sub}</div>
                  </div>
                  {method===m.id && <span style={{color:m.color}}>✓</span>}
                </label>
              ))}
            </div>
          </div>

          {/* Payment-specific UI */}
          {method==="razorpay" && (
            <div className="card">
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{width:32,height:32,borderRadius:7,background:"var(--rp-glow)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>₹</div>
                <div><div className="syne" style={{fontWeight:700,fontSize:14,color:"var(--rp)"}}>Razorpay Checkout</div>
                  <div style={{fontSize:11,color:"var(--muted)"}}>Secure payments · PCI DSS compliant</div></div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[{l:"Full Name",k:"name",p:"Arjun Mehta",type:"text"},{l:"Email Address",k:"email",p:"arjun@example.com",type:"email"}].map(f=>(
                  <div key={f.k}><Label>{f.l}</Label><input type={f.type} placeholder={f.p} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})}/></div>
                ))}
                <div><Label>Phone (for UPI)</Label><input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></div>
                <div><Label>GSTIN (optional)</Label><input type="text" placeholder="22AAAAA0000A1Z5" value={form.gstin} onChange={e=>setForm({...form,gstin:e.target.value})}/></div>
              </div>
              <div style={{marginTop:14,padding:"10px 14px",background:"var(--s2)",borderRadius:8,fontSize:11,color:"var(--muted)",display:"flex",gap:8}}>
                <span>🔒</span><span>Razorpay uses bank-grade 256-bit SSL. Your card data never touches our servers.</span>
              </div>
              <button className="btn btn-rp" style={{width:"100%",marginTop:14,padding:"13px",fontSize:14}} onClick={simulatePayment}>
                Pay ₹{priceINR.toLocaleString()} with Razorpay ₹
              </button>
              <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:10,flexWrap:"wrap"}}>
                {["UPI","Visa","Mastercard","Rupay","Net Banking","EMI"].map(p=>(
                  <span key={p} className="mono" style={{fontSize:9,color:"var(--dim)",border:"1px solid var(--border)",padding:"2px 6px",borderRadius:3}}>{p}</span>
                ))}
              </div>
            </div>
          )}

          {method==="paypal" && (
            <div className="card">
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{width:32,height:32,borderRadius:7,background:"var(--pp-glow)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🅿</div>
                <div><div className="syne" style={{fontWeight:700,fontSize:14,color:"#4DA8E8"}}>PayPal Subscription</div>
                  <div style={{fontSize:11,color:"var(--muted)"}}>PayPal Subscription API · Auto-renews</div></div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[{l:"Full Name",k:"name",p:"Sarah Chen"},{l:"Email Address",k:"email",p:"sarah@example.com"}].map(f=>(
                  <div key={f.k}><Label>{f.l}</Label><input placeholder={f.p} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})}/></div>
                ))}
              </div>
              <div style={{margin:"14px 0",padding:"12px",background:"var(--s2)",borderRadius:8,border:"1px solid rgba(0,112,186,0.2)"}}>
                <div style={{fontSize:11,color:"var(--muted)",marginBottom:6}}>You will be redirected to PayPal to authorize:</div>
                <div style={{fontSize:12,color:"var(--text)"}}>✓ Recurring billing of <strong>${priceUSD}/month</strong></div>
                <div style={{fontSize:12,color:"var(--text)"}}>✓ Cancel anytime from PayPal or your dashboard</div>
                <div style={{fontSize:12,color:"var(--text)"}}>✓ {plan.id==="pro"?"14-day free trial":"Immediate activation"}</div>
              </div>
              <button className="btn btn-pp" style={{width:"100%",padding:"13px",fontSize:14}} onClick={simulatePayment}>
                🅿 Continue with PayPal — ${priceUSD}/mo
              </button>
            </div>
          )}

          {method==="crypto" && (
            <div className="card">
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{width:32,height:32,borderRadius:7,background:"var(--crypto-glow)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>◈</div>
                <div><div className="syne" style={{fontWeight:700,fontSize:14,color:"var(--crypto)"}}>USDC on Polygon</div>
                  <div style={{fontSize:11,color:"var(--muted)"}}>Zero gas fee · Instant settlement</div></div>
              </div>

              {cryptoStage==="generate" && (
                <>
                  <div style={{padding:"16px",background:"var(--s2)",borderRadius:10,marginBottom:14}}>
                    <div style={{fontSize:11,color:"var(--muted)",marginBottom:8}}>SEND EXACTLY</div>
                    <div className="mono syne" style={{fontSize:28,fontWeight:700,color:"var(--crypto)",marginBottom:2}}>{priceUSDC} USDC</div>
                    <div style={{fontSize:11,color:"var(--muted)"}}>on Polygon (MATIC) network · USDC contract: 0x2791...3C61</div>
                  </div>
                  <div style={{marginBottom:14}}>
                    <Label>Payment Wallet Address (unique per session)</Label>
                    <div style={{display:"flex",gap:8,alignItems:"center",marginTop:6}}>
                      <div className="mono" style={{flex:1,padding:"10px 12px",background:"var(--s2)",border:"1px solid var(--border2)",borderRadius:8,fontSize:12,wordBreak:"break-all",color:"var(--text)"}}>{walletAddr}</div>
                      <CopyBtn text={walletAddr}/>
                    </div>
                    <div style={{fontSize:10,color:"var(--muted)",marginTop:5}}>⚠ Send ONLY USDC on Polygon. Sending other tokens or on wrong network results in permanent loss.</div>
                  </div>
                  <div style={{padding:"10px 14px",background:"var(--amber-dim)",border:"1px solid rgba(245,158,11,0.2)",borderRadius:8,marginBottom:14,fontSize:11,color:"var(--amber)"}}>
                    ⏱ This address expires in <strong>30 minutes</strong>. Payment window: 5 confirmations required.
                  </div>
                  <button className="btn btn-crypto" style={{width:"100%",padding:"13px",fontSize:14}} onClick={simulateCrypto}>
                    ◈ I've sent the payment — Monitor On-Chain
                  </button>
                </>
              )}

              {(cryptoStage==="waiting"||cryptoStage==="confirming") && (
                <div style={{textAlign:"center",padding:"20px 0"}}>
                  <div style={{marginBottom:16,animation:"cryptoPulse 2s infinite",display:"inline-block",padding:"16px",borderRadius:"50%",background:"var(--crypto-glow)"}}>
                    <Spinner size={32} color="var(--crypto)"/>
                  </div>
                  <div className="syne" style={{fontWeight:700,fontSize:16,marginBottom:8}}>
                    {cryptoStage==="waiting"?"Waiting for transaction…":"Confirming on Polygon…"}
                  </div>
                  <div style={{fontSize:12,color:"var(--muted)",marginBottom:16}}>Transaction detected — waiting for confirmations</div>
                  <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:12}}>
                    {Array.from({length:5}).map((_,i)=>(
                      <div key={i} style={{width:28,height:28,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,fontFamily:"DM Mono",
                        background:i<confirmations?"var(--green-dim)":"var(--s2)",
                        color:i<confirmations?"var(--green)":"var(--dim)",
                        border:`1px solid ${i<confirmations?"var(--green)":"var(--border)"}`}}>
                        {i<confirmations?"✓":i+1}
                      </div>
                    ))}
                  </div>
                  <div style={{fontSize:11,color:"var(--muted)",fontFamily:"DM Mono"}}>{confirmations}/5 confirmations · {shortAddr(txHash)}</div>
                  <ProgressBar pct={confirmations/5*100} color="var(--crypto)"/>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card" style={{position:"sticky",top:0}}>
            <div className="syne" style={{fontWeight:800,fontSize:15,marginBottom:16}}>Order Summary</div>

            {/* Plan */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid var(--border)"}}>
              <div>
                <div className="syne" style={{fontWeight:700,fontSize:13}}>{plan.name} Plan</div>
                <div style={{fontSize:11,color:"var(--muted)",textTransform:"capitalize"}}>{billing} billing</div>
              </div>
              <div className="mono syne" style={{fontWeight:700,fontSize:14}}>
                {method==="crypto"?`${priceUSDC} USDC`:method==="razorpay"?`₹${priceINR}`:`$${priceUSD}`}
              </div>
            </div>

            {/* Trial */}
            {plan.id==="pro" && (
              <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--border)",fontSize:12}}>
                <span style={{color:"var(--green)"}}>✦ 14-day free trial</span>
                <span className="mono" style={{color:"var(--green)"}}>-{method==="crypto"?`${priceUSDC} USDC`:method==="razorpay"?`₹${priceINR}`:`$${priceUSD}`}</span>
              </div>
            )}

            {/* GST */}
            {method==="razorpay" && (
              <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--border)",fontSize:12}}>
                <span style={{color:"var(--muted)"}}>GST (18%)</span>
                <span className="mono">₹{Math.round(priceINR*0.18)}</span>
              </div>
            )}

            {/* Total */}
            <div style={{display:"flex",justifyContent:"space-between",padding:"14px 0",fontSize:16}}>
              <span className="syne" style={{fontWeight:800}}>Today's charge</span>
              <span className="mono syne" style={{fontWeight:800,color:method==="razorpay"?"var(--rp)":method==="paypal"?"#4DA8E8":"var(--crypto)"}}>
                {plan.id==="pro"?"₹0 (Trial)":
                  method==="crypto"?`${priceUSDC} USDC`:
                  method==="razorpay"?`₹${Math.round(priceINR*1.18).toLocaleString()}`:
                  `$${priceUSD}`}
              </span>
            </div>

            {/* Security badges */}
            <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:8}}>
              {["🔒 256-bit SSL encryption","✓ Webhook signature verified","♻ Cancel anytime, no questions","📧 Invoice sent automatically"].map(b=>(
                <div key={b} style={{fontSize:11,color:"var(--muted)",display:"flex",gap:6,alignItems:"center"}}>{b}</div>
              ))}
            </div>
          </div>

          {/* Features unlocked */}
          <div className="card">
            <div className="syne" style={{fontWeight:700,fontSize:12,color:"var(--muted)",marginBottom:10,letterSpacing:"0.5px"}}>YOU'LL UNLOCK</div>
            {plan.features.filter(f=>f.ok).slice(0,5).map((f,i)=>(
              <div key={i} style={{display:"flex",gap:8,alignItems:"center",padding:"5px 0",fontSize:11,color:"var(--text)"}}>
                <span style={{color:PLANS.find(p=>p.id===plan.id)?.color}}>✓</span>{f.t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUBSCRIPTION MANAGEMENT
// ─────────────────────────────────────────────────────────────────────────────
function SubscriptionPage({onUpgrade}) {
  const [sub] = useState({
    plan:"Pro", billing:"monthly", status:"active", gateway:"razorpay",
    started:"2026-01-08", nextRenewal:"2026-03-08", amount:"₹999",
    subId:"rzp_sub_01HXYZ789", trialEnd:null,
    invoices:[
      {date:"2026-02-08",amount:"₹999",status:"paid",id:"INV-2026-0021"},
      {date:"2026-01-08",amount:"₹0 (Trial)",status:"paid",id:"INV-2026-0014"},
    ]
  });
  const [cancelling, setCancelling] = useState(false);
  const [upgrading, setUpgrading] = useState(false);

  const daysLeft = Math.ceil((new Date(sub.nextRenewal)-Date.now())/86400000);

  return (
    <div className="fade-up">
      <SectionHeader title="Subscription" sub="Manage billing, invoices, and plan details"/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:20}}>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {/* Current Plan */}
          <div className="card" style={{border:"1px solid var(--blue)30",background:"var(--blue-dim)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
                  <span className="syne" style={{fontSize:22,fontWeight:800,color:"var(--blue)"}}>{sub.plan}</span>
                  <StatusBadge s={sub.status}/>
                  <GatewayBadge gw={sub.gateway}/>
                </div>
                <div style={{fontSize:12,color:"var(--muted)"}}>{sub.billing.charAt(0).toUpperCase()+sub.billing.slice(1)} · Next renewal: <strong style={{color:"var(--text)"}}>{sub.nextRenewal}</strong></div>
              </div>
              <div style={{textAlign:"right"}}>
                <div className="mono syne" style={{fontSize:22,fontWeight:700,color:"var(--text)"}}>{sub.amount}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>/month</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn btn-primary btn-sm" onClick={()=>setUpgrading(true)}>↑ Upgrade Plan</button>
              <button className="btn btn-ghost btn-sm">⟳ Change Billing Cycle</button>
              <button className="btn btn-danger btn-sm" onClick={()=>setCancelling(true)}>Cancel Subscription</button>
            </div>
          </div>

          {/* Upgrade Modal */}
          {upgrading && (
            <div className="card" style={{border:"1px solid var(--border2)"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <span className="syne" style={{fontWeight:700,fontSize:14}}>Upgrade Plan</span>
                <button className="btn btn-ghost btn-sm" onClick={()=>setUpgrading(false)}>✕ Close</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                {PLANS.filter(p=>p.id!=="free"&&p.id!=="pro").map(p=>(
                  <div key={p.id} style={{padding:"14px",border:`1px solid ${p.color}40`,borderRadius:10,cursor:"pointer"}}
                    onClick={()=>{setUpgrading(false);onUpgrade(p);}}>
                    <div className="syne" style={{fontWeight:700,color:p.color,marginBottom:4}}>{p.name}</div>
                    <div className="mono" style={{fontSize:18,fontWeight:700,marginBottom:8}}>₹{p.monthlyPrice}/mo</div>
                    <div style={{fontSize:11,color:"var(--muted)",marginBottom:8}}>Prorated upgrade — only pay the difference</div>
                    <div style={{fontSize:11,color:"var(--green)"}}>
                      + ₹{(p.monthlyPrice-999)} prorated now
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cancel Modal */}
          {cancelling && (
            <div className="card" style={{border:"1px solid var(--red)30",background:"var(--red-dim)"}}>
              <div className="syne" style={{fontWeight:700,fontSize:14,color:"var(--red)",marginBottom:8}}>Cancel Subscription?</div>
              <p style={{fontSize:12,color:"var(--muted)",marginBottom:14}}>
                Your Pro access continues until <strong style={{color:"var(--text)"}}>{sub.nextRenewal}</strong> ({daysLeft} days).
                After that, you'll be downgraded to the Free plan. No refund for the current billing period.
              </p>
              <div style={{display:"flex",gap:8}}>
                <button className="btn btn-danger btn-sm">Confirm Cancellation</button>
                <button className="btn btn-ghost btn-sm" onClick={()=>setCancelling(false)}>Keep Subscription</button>
              </div>
            </div>
          )}

          {/* Usage */}
          <div className="card">
            <div className="syne" style={{fontWeight:700,fontSize:14,marginBottom:14}}>Usage This Period</div>
            {[
              {l:"Strategy Saves",used:23,max:100,color:"var(--blue)"},
              {l:"Backtest Runs",used:8,max:30,color:"var(--green)"},
              {l:"Price Alerts",used:14,max:20,color:"var(--amber)"},
              {l:"API Calls (Pro Add-on)",used:0,max:0,color:"var(--dim)"},
            ].map(r=>(
              <div key={r.l} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                  <span style={{color:"var(--muted)"}}>{r.l}</span>
                  <span className="mono" style={{color:r.max&&r.used/r.max>0.8?"var(--amber)":"var(--muted)"}}>{r.max?`${r.used}/${r.max}`:"Unlimited"}</span>
                </div>
                {r.max>0&&<ProgressBar pct={r.used/r.max*100} color={r.used/r.max>0.8?"var(--amber)":r.color}/>}
              </div>
            ))}
          </div>

          {/* Invoice History */}
          <div className="card" style={{padding:0,overflow:"hidden"}}>
            <div style={{padding:"14px 20px",borderBottom:"1px solid var(--border)"}}>
              <span className="syne" style={{fontWeight:700,fontSize:14}}>Invoice History</span>
            </div>
            <table>
              <thead><tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {sub.invoices.map((inv,i)=>(
                  <tr key={i}>
                    <td className="mono" style={{color:"var(--blue)",fontSize:11}}>{inv.id}</td>
                    <td style={{color:"var(--muted)"}}>{inv.date}</td>
                    <td className="mono">{inv.amount}</td>
                    <td><StatusBadge s={inv.status}/></td>
                    <td><button className="btn btn-ghost btn-sm" style={{fontSize:10}}>↓ PDF</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card">
            <div className="syne" style={{fontWeight:700,fontSize:13,marginBottom:12,color:"var(--muted)",letterSpacing:"0.5px"}}>BILLING DETAILS</div>
            {[
              {l:"Subscription ID",v:sub.subId},
              {l:"Gateway",v:"Razorpay"},
              {l:"Payment Method",v:"Saved Card •••• 4242"},
              {l:"Billing Cycle",v:"Monthly"},
              {l:"Plan Started",v:sub.started},
              {l:"Next Renewal",v:sub.nextRenewal},
              {l:"Grace Period",v:"3 days after failed payment"},
            ].map(r=>(
              <div key={r.l} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid var(--border)",fontSize:11}}>
                <span style={{color:"var(--muted)"}}>{r.l}</span>
                <span className="mono" style={{color:"var(--text)",fontSize:10,textAlign:"right",maxWidth:160,wordBreak:"break-all"}}>{r.v}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{background:"var(--green-dim)",border:"1px solid rgba(16,185,129,0.2)"}}>
            <div className="syne" style={{fontWeight:700,color:"var(--green)",marginBottom:6}}>✓ Subscription Healthy</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>{daysLeft} days until next renewal. Auto-renew is on.</div>
          </div>

          <div className="card">
            <div className="syne" style={{fontWeight:700,fontSize:13,marginBottom:10}}>Webhook Status</div>
            {[{e:"payment.captured",s:"ok"},{e:"subscription.activated",s:"ok"},{e:"subscription.renewed",s:"ok"},{e:"subscription.cancelled",s:"idle"}].map(w=>(
              <div key={w.e} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",fontSize:11}}>
                <span className="mono" style={{color:"var(--muted)",fontSize:10}}>{w.e}</span>
                <span style={{color:w.s==="ok"?"var(--green)":"var(--dim)",fontSize:10}}>{w.s==="ok"?"● Active":"○ Idle"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ADMIN DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
function AdminDashboard() {
  const [filter, setFilter] = useState("all");
  const [gwFilter, setGwFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [activeTab, setAdminTab] = useState("payments");
  const [selectedTx, setSelectedTx] = useState(null);

  const filtered = MOCK_PAYMENTS.filter(p=>{
    if(filter!=="all"&&p.status!==filter) return false;
    if(gwFilter!=="all"&&p.gateway!==gwFilter) return false;
    if(search&&!p.user.toLowerCase().includes(search.toLowerCase())&&!p.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: MOCK_PAYMENTS.length,
    active: MOCK_PAYMENTS.filter(p=>p.status==="active"||p.status==="confirmed").length,
    revenue_inr: 45820,
    mrr: 45820,
    pp: MOCK_PAYMENTS.filter(p=>p.gateway==="paypal").length,
    rp: MOCK_PAYMENTS.filter(p=>p.gateway==="razorpay").length,
    crypto: MOCK_PAYMENTS.filter(p=>p.gateway==="crypto").length,
  };

  const ADMIN_TABS = ["payments","webhooks","analytics","schema","env","deployment"];

  return (
    <div className="fade-up">
      <SectionHeader title="Admin Dashboard" sub="Payment management · Webhook monitoring · Analytics"
        right={<div style={{display:"flex",gap:8}}><span className="dot-live"/><span style={{fontSize:11,color:"var(--muted)"}}>Live</span></div>}/>

      {/* Admin Tab Nav */}
      <div style={{display:"flex",gap:4,marginBottom:20,borderBottom:"1px solid var(--border)",paddingBottom:0}}>
        {ADMIN_TABS.map(t=>(
          <button key={t} onClick={()=>setAdminTab(t)} className="syne"
            style={{padding:"8px 16px",background:"transparent",border:"none",fontSize:11,fontWeight:700,letterSpacing:"0.5px",
              color:activeTab===t?"var(--blue)":"var(--muted)",
              borderBottom:`2px solid ${activeTab===t?"var(--blue)":"transparent"}`,
              textTransform:"uppercase",transition:"all 0.15s",cursor:"pointer"}}>
            {t}
          </button>
        ))}
      </div>

      {activeTab==="payments" && (
        <>
          {/* Stats Row */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:16}}>
            <StatCard label="Total Users" value={stats.total} icon="👤" color="var(--blue)" trend={12}/>
            <StatCard label="Active Subs" value={stats.active} icon="✓" color="var(--green)" trend={8}/>
            <StatCard label="MRR" value={`₹${fmt(stats.mrr)}`} icon="₹" color="var(--gold)" trend={15}/>
            <StatCard label="PayPal" value={stats.pp} icon="🅿" color="#4DA8E8"/>
            <StatCard label="Razorpay" value={stats.rp} icon="₹" color="var(--rp)"/>
            <StatCard label="Crypto" value={stats.crypto} icon="◈" color="var(--crypto)"/>
          </div>

          {/* Filters */}
          <div className="card" style={{padding:"12px 16px",marginBottom:12,display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
            <input placeholder="Search user or email…" value={search} onChange={e=>setSearch(e.target.value)} style={{width:220}}/>
            <div style={{display:"flex",gap:4}}>
              {["all","active","pending","cancelled","failed"].map(s=>(
                <button key={s} onClick={()=>setFilter(s)} className="syne btn btn-sm"
                  style={{fontWeight:700,fontSize:10,letterSpacing:"0.5px",textTransform:"uppercase",
                    background:filter===s?"var(--blue)":"transparent",color:filter===s?"#fff":"var(--muted)",
                    border:`1px solid ${filter===s?"var(--blue)":"var(--border2)"}`,borderRadius:5,padding:"4px 10px"}}>
                  {s}
                </button>
              ))}
            </div>
            <div style={{display:"flex",gap:4,marginLeft:"auto"}}>
              {["all","razorpay","paypal","crypto"].map(g=>(
                <button key={g} onClick={()=>setGwFilter(g)} className="syne btn btn-sm"
                  style={{fontWeight:700,fontSize:10,textTransform:"uppercase",
                    background:gwFilter===g?"var(--s3)":"transparent",color:gwFilter===g?"var(--text)":"var(--muted)",
                    border:`1px solid ${gwFilter===g?"var(--border2)":"transparent"}`,borderRadius:5,padding:"4px 10px"}}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Payments Table */}
          <div className="card" style={{padding:0,overflow:"hidden"}}>
            <table>
              <thead><tr><th>User</th><th>Plan</th><th>Amount</th><th>Gateway</th><th>Status</th><th>Date</th><th>Tx ID</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map(p=>(
                  <tr key={p.id} style={{cursor:"pointer"}} onClick={()=>setSelectedTx(selectedTx?.id===p.id?null:p)}>
                    <td>
                      <div style={{fontWeight:600,fontSize:12}}>{p.user}</div>
                      <div style={{fontSize:10,color:"var(--muted)"}}>{p.email}</div>
                    </td>
                    <td><span className="syne" style={{fontWeight:700,fontSize:11}}>{p.plan}</span></td>
                    <td className="mono" style={{fontSize:11}}>{p.amount}</td>
                    <td><GatewayBadge gw={p.gateway}/></td>
                    <td><StatusBadge s={p.status}/></td>
                    <td style={{color:"var(--muted)",fontSize:11}}>{p.date}</td>
                    <td className="mono" style={{fontSize:10,color:"var(--dim)"}}>{shortAddr(p.txId.length>10?p.txId:"0x"+p.txId)}</td>
                    <td>
                      <div style={{display:"flex",gap:4"}}>
                        <button className="btn btn-ghost btn-sm" style={{fontSize:10}} onClick={e=>{e.stopPropagation();}}>Activate</button>
                        <button className="btn btn-danger btn-sm" style={{fontSize:10}} onClick={e=>{e.stopPropagation();}}>Refund</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Transaction Detail Panel */}
          {selectedTx && (
            <div className="card fade-up" style={{marginTop:14,border:`1px solid ${selectedTx.gateway==="paypal"?"var(--pp)":selectedTx.gateway==="razorpay"?"var(--rp)":"var(--crypto)"}30`}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <span className="syne" style={{fontWeight:700,fontSize:14}}>Transaction Detail</span>
                <button className="btn btn-ghost btn-sm" onClick={()=>setSelectedTx(null)}>✕ Close</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
                {[
                  {l:"User",v:selectedTx.user},{l:"Email",v:selectedTx.email},
                  {l:"Plan",v:selectedTx.plan},{l:"Amount",v:selectedTx.amount},
                  {l:"Gateway",v:selectedTx.gateway},{l:"Status",v:selectedTx.status},
                  {l:"Date",v:selectedTx.date},{l:"Country",v:selectedTx.country},
                  {l:"Tx / Sub ID",v:selectedTx.txId},{l:"Payment ID",v:selectedTx.id},
                ].map(r=>(
                  <div key={r.l} style={{background:"var(--s2)",borderRadius:7,padding:"10px 12px"}}>
                    <div style={{fontSize:9,color:"var(--muted)",fontFamily:"Syne",fontWeight:700,letterSpacing:"0.6px",marginBottom:4,textTransform:"uppercase"}}>{r.l}</div>
                    <div className="mono" style={{fontSize:11,color:"var(--text)"}}>{r.v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {activeTab==="webhooks" && (
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
            {[{label:"Webhooks Received",val:"1,284",icon:"📨",color:"var(--blue)"},{label:"Processed",val:"1,279",icon:"✓",color:"var(--green)"},{label:"Failed",val:"5",icon:"✕",color:"var(--red)"}].map(s=>(
              <StatCard key={s.label} label={s.label} value={s.val} icon={s.icon} color={s.color}/>
            ))}
          </div>

          {/* Endpoint URLs */}
          <div className="card">
            <div className="syne" style={{fontWeight:700,fontSize:14,marginBottom:12}}>Webhook Endpoints</div>
            {[
              {label:"Razorpay",url:"/api/webhooks/razorpay",color:"var(--rp)",events:["payment.captured","subscription.activated","subscription.cancelled","payment.failed"]},
              {label:"PayPal",url:"/api/webhooks/paypal",color:"#4DA8E8",events:["BILLING.SUBSCRIPTION.ACTIVATED","BILLING.SUBSCRIPTION.CANCELLED","PAYMENT.SALE.COMPLETED"]},
              {label:"Crypto (Alchemy)",url:"/api/webhooks/crypto",color:"var(--crypto)",events:["address_activity","token_transfer","mined_transaction"]},
            ].map(ep=>(
              <div key={ep.label} style={{marginBottom:14,padding:"12px 14px",background:"var(--s2)",borderRadius:8,border:`1px solid ${ep.color}20`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span className="syne" style={{fontWeight:700,fontSize:13,color:ep.color}}>{ep.label}</span>
                  <span className="dot-live"/>
                </div>
                <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>
                  <code className="mono" style={{flex:1,padding:"6px 10px",background:"var(--bg)",borderRadius:5,fontSize:11,color:"var(--text)"}}>POST https://app.optiflow.in{ep.url}</code>
                  <CopyBtn text={`POST https://app.optiflow.in${ep.url}`}/>
                </div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {ep.events.map(e=><span key={e} className="mono" style={{fontSize:9,padding:"2px 7px",background:"var(--bg)",border:"1px solid var(--border)",borderRadius:3,color:"var(--muted)"}}>{e}</span>)}
                </div>
              </div>
            ))}
          </div>

          {/* Live Event Log */}
          <div className="card" style={{padding:0,overflow:"hidden"}}>
            <div style={{padding:"12px 16px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between"}}>
              <span className="syne" style={{fontWeight:700,fontSize:13}}>Live Event Log</span>
              <span className="dot-live"/>
            </div>
            <table>
              <thead><tr><th>Time</th><th>Gateway</th><th>Event</th><th>Status</th><th>Duration</th><th>Payload Preview</th></tr></thead>
              <tbody>
                {MOCK_WEBHOOKS.map(w=>(
                  <tr key={w.id}>
                    <td className="mono" style={{color:"var(--muted)",fontSize:11}}>{w.time}</td>
                    <td><GatewayBadge gw={w.gateway}/></td>
                    <td className="mono" style={{fontSize:10,color:"var(--text)"}}>{w.event}</td>
                    <td><StatusBadge s={w.status}/></td>
                    <td className="mono" style={{fontSize:10,color:"var(--muted)"}}>{w.duration}</td>
                    <td className="mono" style={{fontSize:10,color:"var(--dim)",maxWidth:200,overflow:"hidden",textOverflow:"ellipsis"}}>{w.payload}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab==="analytics" && (
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            {/* Revenue by gateway */}
            <div className="card">
              <div className="syne" style={{fontWeight:700,marginBottom:14,fontSize:14}}>Revenue by Gateway</div>
              {[{gw:"Razorpay",pct:58,amt:"₹26,576",color:"var(--rp)"},{gw:"PayPal",pct:32,amt:"₹14,662",color:"#4DA8E8"},{gw:"Crypto USDC",pct:10,amt:"₹4,582",color:"var(--crypto)"}].map(r=>(
                <div key={r.gw} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                    <span style={{color:"var(--muted)"}}>{r.gw}</span>
                    <span className="mono">{r.amt} <span style={{color:"var(--dim)"}}>({r.pct}%)</span></span>
                  </div>
                  <ProgressBar pct={r.pct} color={r.color}/>
                </div>
              ))}
            </div>
            {/* Plan distribution */}
            <div className="card">
              <div className="syne" style={{fontWeight:700,marginBottom:14,fontSize:14}}>Plan Distribution</div>
              {[{plan:"Free",count:342,pct:65,color:"var(--muted)"},{plan:"Pro",count:142,pct:27,color:"var(--blue)"},{plan:"Elite",count:36,pct:7,color:"#8B5CF6"},{plan:"Enterprise",count:5,pct:1,color:"var(--gold)"}].map(r=>(
                <div key={r.plan} style={{marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                    <span style={{color:r.color,fontFamily:"Syne",fontWeight:700}}>{r.plan}</span>
                    <span className="mono" style={{color:"var(--muted)"}}>{r.count} users ({r.pct}%)</span>
                  </div>
                  <ProgressBar pct={r.pct} color={r.color}/>
                </div>
              ))}
            </div>
          </div>
          {/* Churn & MRR */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
            {[
              {label:"Churn Rate",value:"2.8%",sub:"Month over month",color:"var(--red)",icon:"↓",trend:-0.4},
              {label:"LTV (Pro)",value:"₹9,600",sub:"12-month avg",color:"var(--green)",icon:"↑"},
              {label:"CAC",value:"₹680",sub:"Cost per acquisition",color:"var(--amber)",icon:"$"},
              {label:"LTV:CAC",value:"14.1x",sub:"Healthy > 3x",color:"var(--blue)",icon:"×"},
            ].map(s=><StatCard key={s.label} {...s}/>)}
          </div>
        </div>
      )}

      {activeTab==="schema" && (
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card" style={{background:"var(--bg)",border:"1px solid var(--border)"}}>
            <div className="syne" style={{fontWeight:700,fontSize:14,color:"var(--blue)",marginBottom:14}}>Database Schema — PostgreSQL</div>
            {[
              {table:"users", cols:["id UUID PK","email TEXT UNIQUE","name TEXT","country TEXT","plan_id UUID FK","created_at TIMESTAMPTZ","trial_ends_at TIMESTAMPTZ","last_login TIMESTAMPTZ"]},
              {table:"plans", cols:["id UUID PK","name TEXT","price_monthly NUMERIC","price_yearly NUMERIC","features JSONB","stripe_product_id TEXT","rzp_plan_id TEXT","pp_plan_id TEXT"]},
              {table:"subscriptions", cols:["id UUID PK","user_id UUID FK","plan_id UUID FK","gateway TEXT (paypal|razorpay|crypto)","gateway_sub_id TEXT","status TEXT (active|cancelled|expired|trial|past_due)","billing_cycle TEXT","current_period_start TIMESTAMPTZ","current_period_end TIMESTAMPTZ","trial_end TIMESTAMPTZ","cancel_at_period_end BOOLEAN","grace_period_end TIMESTAMPTZ","metadata JSONB"]},
              {table:"payments", cols:["id UUID PK","user_id UUID FK","subscription_id UUID FK","gateway TEXT","gateway_payment_id TEXT","amount NUMERIC","currency TEXT","status TEXT (pending|completed|failed|refunded)","created_at TIMESTAMPTZ","metadata JSONB"]},
              {table:"payment_events", cols:["id UUID PK","gateway TEXT","event_type TEXT","payload JSONB","processed BOOLEAN","idempotency_key TEXT UNIQUE","created_at TIMESTAMPTZ","processed_at TIMESTAMPTZ","error TEXT"]},
              {table:"wallet_transactions (crypto)", cols:["id UUID PK","user_id UUID FK","wallet_address TEXT","tx_hash TEXT UNIQUE","amount_usdc NUMERIC","expected_amount NUMERIC","confirmations INTEGER","status TEXT (pending|confirming|confirmed|expired|underpaid|overpaid)","polygon_block_number BIGINT","detected_at TIMESTAMPTZ","confirmed_at TIMESTAMPTZ"]},
            ].map(s=>(
              <div key={s.table} style={{marginBottom:14,padding:"12px 14px",background:"var(--s1)",borderRadius:8,border:"1px solid var(--border)"}}>
                <div className="mono syne" style={{color:"var(--gold)",fontWeight:700,fontSize:12,marginBottom:8}}>TABLE: {s.table}</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:3}}>
                  {s.cols.map(c=><div key={c} className="mono" style={{fontSize:10,color:"var(--muted)",padding:"2px 0"}}>{c}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab==="env" && (
        <div className="card" style={{background:"var(--bg)"}}>
          <div className="syne" style={{fontWeight:700,fontSize:14,color:"var(--green)",marginBottom:14}}>Environment Variables</div>
          {[
            {section:"APP", vars:[{k:"NODE_ENV",v:"production"},{k:"APP_URL",v:"https://app.optiflow.in"},{k:"JWT_SECRET",v:"<256-bit random hex>"}]},
            {section:"DATABASE", vars:[{k:"DATABASE_URL",v:"postgresql://user:pass@host:5432/optiflow"},{k:"REDIS_URL",v:"redis://host:6379"}]},
            {section:"RAZORPAY", vars:[{k:"RAZORPAY_KEY_ID",v:"rzp_live_XXXXXXXXXXXX"},{k:"RAZORPAY_KEY_SECRET",v:"<secret>"},{k:"RAZORPAY_WEBHOOK_SECRET",v:"<webhook-secret>"}]},
            {section:"PAYPAL", vars:[{k:"PAYPAL_CLIENT_ID",v:"XXXXXXXXXX"},{k:"PAYPAL_CLIENT_SECRET",v:"<secret>"},{k:"PAYPAL_WEBHOOK_ID",v:"<webhook-id>"},{k:"PAYPAL_MODE",v:"live"}]},
            {section:"CRYPTO / POLYGON", vars:[{k:"ALCHEMY_API_KEY",v:"<key>"},{k:"POLYGON_RPC_URL",v:"https://polygon-mainnet.g.alchemy.com/v2/<key>"},{k:"USDC_CONTRACT_POLYGON",v:"0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"},{k:"WALLET_PRIVATE_KEY",v:"<HD wallet master key — NEVER expose>"},{k:"CRYPTO_WEBHOOK_SECRET",v:"<secret>"}]},
            {section:"EMAIL", vars:[{k:"SENDGRID_API_KEY",v:"SG.XXXX"},{k:"FROM_EMAIL",v:"billing@optiflow.in"}]},
          ].map(s=>(
            <div key={s.section} style={{marginBottom:16}}>
              <div className="syne" style={{fontSize:10,fontWeight:800,color:"var(--muted)",letterSpacing:"0.8px",marginBottom:8,textTransform:"uppercase"}}># {s.section}</div>
              {s.vars.map(v=>(
                <div key={v.k} style={{display:"flex",gap:4,marginBottom:3}}>
                  <code className="mono" style={{color:"var(--blue)",fontSize:11,minWidth:220}}>{v.k}</code>
                  <code className="mono" style={{color:"var(--muted)",fontSize:11}}>= "{v.v}"</code>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {activeTab==="deployment" && (
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {[
            {title:"Folder Structure", color:"var(--blue)", content:[
              "payment-saas/",
              "├── apps/",
              "│   ├── api/                 # Express / NestJS backend",
              "│   │   ├── src/",
              "│   │   │   ├── gateways/",
              "│   │   │   │   ├── razorpay.service.ts",
              "│   │   │   │   ├── paypal.service.ts",
              "│   │   │   │   └── crypto.service.ts",
              "│   │   │   ├── webhooks/",
              "│   │   │   │   ├── razorpay.webhook.ts",
              "│   │   │   │   ├── paypal.webhook.ts",
              "│   │   │   │   └── crypto.webhook.ts",
              "│   │   │   ├── subscriptions/",
              "│   │   │   │   ├── subscription.service.ts",
              "│   │   │   │   ├── feature-gate.middleware.ts",
              "│   │   │   │   └── proration.service.ts",
              "│   │   │   ├── payments/",
              "│   │   │   │   ├── payment.service.ts",
              "│   │   │   │   └── idempotency.service.ts",
              "│   │   │   └── crypto/",
              "│   │   │       ├── wallet.service.ts",
              "│   │   │       ├── polygon.provider.ts",
              "│   │   │       └── usdc.monitor.ts",
              "│   └── web/                 # Next.js frontend",
              "│       ├── pages/",
              "│       │   ├── pricing.tsx",
              "│       │   ├── checkout/[planId].tsx",
              "│       │   └── dashboard/billing.tsx",
              "│       └── components/payments/",
              "├── infra/",
              "│   ├── docker-compose.yml",
              "│   ├── k8s/",
              "│   └── terraform/aws/",
              "└── scripts/",
              "    ├── seed-plans.ts",
              "    └── test-webhooks.sh",
            ]},
            {title:"API Endpoints", color:"var(--green)", content:[
              "POST  /api/create-checkout-session    → Initiate payment (all gateways)",
              "GET   /api/subscription/status        → Current subscription state",
              "POST  /api/subscription/cancel        → Cancel at period end",
              "POST  /api/subscription/upgrade       → Prorate & upgrade plan",
              "POST  /api/webhooks/razorpay          → Razorpay event receiver",
              "POST  /api/webhooks/paypal            → PayPal event receiver",
              "POST  /api/webhooks/crypto            → Alchemy/crypto event receiver",
              "GET   /api/crypto/wallet-address      → Generate unique deposit address",
              "GET   /api/crypto/tx-status/:txHash   → Check on-chain confirmation",
              "GET   /api/payments/invoices          → User invoice history",
              "POST  /api/admin/refund               → Manual refund (admin only)",
              "POST  /api/admin/activate             → Manual activation (admin only)",
              "GET   /api/admin/payments             → All payments (admin only)",
            ]},
            {title:"Webhook Verification Code", color:"var(--crypto)", content:[
              "// razorpay.webhook.ts — signature verification",
              "import * as crypto from 'crypto';",
              "",
              "export function verifyRazorpayWebhook(body: Buffer, sig: string): boolean {",
              "  const expected = crypto",
              "    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)",
              "    .update(body).digest('hex');",
              "  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig));",
              "}",
              "",
              "// paypal.webhook.ts — PayPal signature verification",
              "export async function verifyPayPalWebhook(headers, body, webhookId) {",
              "  const res = await paypalClient.post('/v1/notifications/verify-webhook-signature',{",
              "    auth_algo: headers['paypal-auth-algo'],",
              "    cert_url: headers['paypal-cert-url'],",
              "    transmission_id: headers['paypal-transmission-id'],",
              "    transmission_sig: headers['paypal-transmission-sig'],",
              "    transmission_time: headers['paypal-transmission-time'],",
              "    webhook_id: webhookId, webhook_event: body",
              "  });",
              "  return res.data.verification_status === 'SUCCESS';",
              "}",
              "",
              "// crypto.webhook.ts — Alchemy HMAC verification",
              "export function verifyAlchemyWebhook(body: Buffer, sig: string): boolean {",
              "  const hmac = crypto.createHmac('sha256', process.env.CRYPTO_WEBHOOK_SECRET);",
              "  const digest = hmac.update(body).digest('hex');",
              "  return sig === digest;",
              "}",
            ]},
            {title:"Idempotency & Duplicate Prevention", color:"var(--gold)", content:[
              "// idempotency.service.ts",
              "export class IdempotencyService {",
              "  async processOnce(key: string, fn: () => Promise<any>) {",
              "    const existing = await db.paymentEvent.findUnique({",
              "      where: { idempotency_key: key }",
              "    });",
              "    if (existing?.processed) return { skipped: true, result: existing };",
              "",
              "    // Lock with Redis to prevent race conditions",
              "    const lock = await redis.set(`lock:${key}`, '1', 'EX', 30, 'NX');",
              "    if (!lock) throw new Error('Duplicate processing attempt');",
              "",
              "    try {",
              "      const result = await fn();",
              "      await db.paymentEvent.update({",
              "        where: { idempotency_key: key },",
              "        data: { processed: true, processed_at: new Date() }",
              "      });",
              "      return result;",
              "    } finally {",
              "      await redis.del(`lock:${key}`);",
              "    }",
              "  }",
              "}",
            ]},
            {title:"Crypto USDC Monitor (Polygon)", color:"#8B5CF6", content:[
              "// usdc.monitor.ts — monitor unique deposit addresses",
              "import { Alchemy, Network } from 'alchemy-sdk';",
              "",
              "export class USDCMonitor {",
              "  async monitorAddress(walletAddress: string, sessionId: string) {",
              "    const alchemy = new Alchemy({",
              "      apiKey: process.env.ALCHEMY_API_KEY,",
              "      network: Network.MATIC_MAINNET",
              "    });",
              "",
              "    alchemy.ws.on({ method: 'alchemy_pendingTransactions',",
              "      toAddress: walletAddress }, async (tx) => {",
              "        await this.handleIncomingTx(tx, sessionId);",
              "    });",
              "  }",
              "",
              "  async handleIncomingTx(tx, sessionId) {",
              "    // 1. Verify token is USDC on Polygon",
              "    // 2. Decode ERC-20 transfer amount",
              "    // 3. Check underpayment/overpayment",
              "    // 4. Mark as pending, poll for 5 confirmations",
              "    // 5. Activate subscription on confirmation",
              "    // 6. Store txHash as unique key (prevent duplicates)",
              "    const decoded = decodeUSDCTransfer(tx.input);",
              "    const amount = decoded.amount / 1e6; // USDC 6 decimals",
              "    const expected = await getExpectedAmount(sessionId);",
              "",
              "    if (amount < expected * 0.99) return markUnderpaid(sessionId, amount);",
              "    await confirmAfterBlocks(tx.hash, 5, () => activateSubscription(sessionId));",
              "  }",
              "}",
            ]},
            {title:"Production Deployment Notes", color:"var(--rp)", content:[
              "# Docker + Kubernetes deployment",
              "",
              "# 1. Build & push images",
              "docker build -t optiflow-api:latest ./apps/api",
              "docker build -t optiflow-web:latest ./apps/web",
              "docker push ecr.aws/optiflow/api:latest",
              "",
              "# 2. Apply K8s manifests",
              "kubectl apply -f infra/k8s/namespace.yaml",
              "kubectl apply -f infra/k8s/secrets.yaml      # from AWS Secrets Manager",
              "kubectl apply -f infra/k8s/api-deployment.yaml",
              "kubectl apply -f infra/k8s/web-deployment.yaml",
              "kubectl apply -f infra/k8s/ingress.yaml       # ALB with HTTPS",
              "",
              "# 3. Webhook HTTPS required",
              "# Register these URLs in each gateway dashboard:",
              "# Razorpay: https://app.optiflow.in/api/webhooks/razorpay",
              "# PayPal: https://app.optiflow.in/api/webhooks/paypal",
              "# Alchemy: https://app.optiflow.in/api/webhooks/crypto",
              "",
              "# 4. Test webhooks locally",
              "# Razorpay: razorpay-mock send -e payment.captured",
              "# PayPal: use PayPal sandbox + ngrok tunnel",
              "# Crypto: use Alchemy Notify test feature",
              "",
              "# 5. Rate limiting (Express)",
              "# POST /api/webhooks/* → 100/min per IP",
              "# POST /api/create-checkout-session → 10/min per user",
              "# GET  /api/* → 300/min per user",
              "",
              "# 6. Security checklist before go-live:",
              "# ✓ Webhook signature verified before ANY processing",
              "# ✓ idempotency_key stored for all events",
              "# ✓ HTTPS-only enforced at ALB level",
              "# ✓ Secrets in AWS Secrets Manager (not .env files)",
              "# ✓ USDC contract address hardcoded & verified",
              "# ✓ Redis lock prevents duplicate tx processing",
            ]},
          ].map(sec=>(
            <div key={sec.title} className="card" style={{background:"var(--bg)",border:`1px solid ${sec.color}25`,padding:0,overflow:"hidden"}}>
              <div style={{padding:"10px 16px",borderBottom:"1px solid var(--border)",background:"var(--s0)"}}>
                <span className="syne" style={{fontWeight:700,fontSize:12,color:sec.color,letterSpacing:"0.3px"}}>▸ {sec.title}</span>
              </div>
              <div style={{padding:"14px 16px"}}>
                {sec.content.map((line,i)=>(
                  <div key={i} className="mono" style={{fontSize:11,lineHeight:1.7,
                    color: line.startsWith("#")||line.startsWith("//") ? "#5B7499"
                         : line.startsWith("export")||line.startsWith("import")||line.startsWith("const")||line.startsWith("async")||line.startsWith("await") ? "#93C5FD"
                         : line.includes("(")||line.includes("{") ? "#DDD6FE"
                         : "var(--muted)"}}>
                    {line||" "}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NAV + APP SHELL
// ─────────────────────────────────────────────────────────────────────────────
const NAV = [
  {id:"pricing",   icon:"◆", label:"Pricing"},
  {id:"checkout",  icon:"⊕", label:"Checkout"},
  {id:"billing",   icon:"↻", label:"My Subscription"},
  {id:"admin",     icon:"⊞", label:"Admin Panel"},
];

export default function App() {
  const [page, setPage] = useState("pricing");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billing, setBilling] = useState("monthly");
  const userCountry = "IN"; // simulate India user — swap to "US" to see PayPal default

  const handleSelectPlan = (plan, bill) => {
    if(plan.id==="free"){setPage("billing");return;}
    setSelectedPlan(plan);
    setBilling(bill);
    setPage("checkout");
  };

  return (
    <>
      <Styles/>
      <div style={{display:"flex",height:"100vh",width:"100vw",overflow:"hidden",background:"var(--bg)"}}>

        {/* Sidebar */}
        <div style={{width:220,background:"var(--s0)",borderRight:"1px solid var(--border)",display:"flex",flexDirection:"column",flexShrink:0}}>
          {/* Logo */}
          <div style={{padding:"20px 18px 16px",borderBottom:"1px solid var(--border)"}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,var(--blue),var(--crypto))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,fontFamily:"Syne",color:"white"}}>Ω</div>
              <div>
                <div className="syne" style={{fontWeight:800,fontSize:15,letterSpacing:"-0.4px"}}>OptiFlow</div>
                <div style={{fontSize:9,color:"var(--muted)",letterSpacing:"1px",fontFamily:"Syne",fontWeight:600}}>PAYMENTS</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{flex:1,padding:"12px 0"}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setPage(n.id)}
                style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"11px 18px",
                  background:page===n.id?"var(--blue-dim)":"transparent",border:"none",cursor:"pointer",
                  borderLeft:`2px solid ${page===n.id?"var(--blue)":"transparent"}`,transition:"all 0.15s",textAlign:"left"}}>
                <span style={{fontSize:14,color:page===n.id?"var(--blue)":"var(--muted)",width:18,textAlign:"center"}}>{n.icon}</span>
                <span className="syne" style={{fontSize:12,fontWeight:700,color:page===n.id?"var(--blue)":"var(--muted)",letterSpacing:"0.3px"}}>{n.label}</span>
              </button>
            ))}

            <div style={{margin:"16px 18px",height:1,background:"var(--border)"}}/>

            {/* Gateway status */}
            <div style={{padding:"0 18px"}}>
              <div className="syne" style={{fontSize:9,fontWeight:700,letterSpacing:"0.8px",color:"var(--dim)",marginBottom:10,textTransform:"uppercase"}}>Gateway Status</div>
              {[{l:"Razorpay",c:"var(--rp)"},{l:"PayPal",c:"#4DA8E8"},{l:"Polygon USDC",c:"var(--crypto)"}].map(g=>(
                <div key={g.l} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:g.c,animation:"pulse 2s infinite"}}/>
                  <span style={{fontSize:11,color:"var(--muted)",fontFamily:"DM Mono"}}>{g.l}</span>
                </div>
              ))}
            </div>
          </nav>

          {/* User Info */}
          <div style={{padding:"14px 18px",borderTop:"1px solid var(--border)"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{width:30,height:30,borderRadius:"50%",background:"var(--blue-dim)",border:"1px solid var(--blue)30",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,fontFamily:"Syne",color:"var(--blue)"}}>A</div>
              <div>
                <div className="syne" style={{fontWeight:700,fontSize:12}}>Arjun Mehta</div>
                <div style={{fontSize:10,color:"var(--muted)"}}>arjun@trading.in</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:6,padding:"5px 8px",background:"var(--blue-dim)",borderRadius:6,border:"1px solid var(--blue)25"}}>
              <span style={{fontSize:9,fontFamily:"Syne",fontWeight:700,color:"var(--blue)"}}>PRO PLAN</span>
              <span style={{marginLeft:"auto",fontSize:9,color:"var(--muted)",fontFamily:"DM Mono"}}>India 🇮🇳</span>
            </div>
          </div>
        </div>

        {/* Top Bar */}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{height:48,background:"var(--s0)",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",padding:"0 24px",gap:16,flexShrink:0}}>
            <div style={{flex:1,display:"flex",gap:16,alignItems:"center"}}>
              <span className="syne" style={{fontWeight:700,fontSize:13,color:"var(--text)"}}>
                {NAV.find(n=>n.id===page)?.label}
              </span>
              {userCountry==="IN"&&<span style={{fontSize:10,fontFamily:"DM Mono",padding:"2px 8px",background:"var(--rp-glow)",color:"var(--rp)",borderRadius:4,border:"1px solid rgba(46,184,126,0.2)"}}>Razorpay auto-selected · India 🇮🇳</span>}
            </div>
            <div style={{display:"flex",gap:12,alignItems:"center"}}>
              <span className="dot-live"/><span style={{fontSize:11,fontFamily:"DM Mono",color:"var(--muted)"}}>All gateways live</span>
              <div style={{width:1,height:16,background:"var(--border)"}}/>
              <span style={{fontSize:11,fontFamily:"DM Mono",color:"var(--muted)"}}>{new Date().toLocaleTimeString()}</span>
            </div>
          </div>

          {/* Content */}
          <div style={{flex:1,overflowY:"auto",padding:"24px 28px"}}>
            {page==="pricing" && <PricingPage onSelectPlan={handleSelectPlan} userCountry={userCountry}/>}
            {page==="checkout" && selectedPlan && (
              <CheckoutPage plan={selectedPlan} billing={billing} userCountry={userCountry}
                onBack={()=>setPage("pricing")} onSuccess={()=>setPage("billing")}/>
            )}
            {page==="checkout" && !selectedPlan && (
              <div style={{textAlign:"center",paddingTop:60}}>
                <p style={{color:"var(--muted)",marginBottom:16}}>No plan selected.</p>
                <button className="btn btn-primary" onClick={()=>setPage("pricing")}>View Pricing →</button>
              </div>
            )}
            {page==="billing" && <SubscriptionPage onUpgrade={(p)=>{setSelectedPlan(p);setBilling("monthly");setPage("checkout");}}/>}
            {page==="admin" && <AdminDashboard/>}
          </div>
        </div>
      </div>
    </>
  );
}
