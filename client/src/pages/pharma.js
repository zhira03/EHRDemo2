import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #F0F2F7;
  --surface: #FFFFFF;
  --surface2: #F7F8FB;
  --border: #E4E7EF;
  --border2: #CDD2DF;
  --text: #111827;
  --text-2: #4B5563;
  --text-3: #9CA3AF;
  --primary: #4F46E5;
  --primary-d: #3730A3;
  --primary-l: #EEF2FF;
  --primary-m: #C7D2FE;
  --danger: #DC2626;
  --danger-l: #FEF2F2;
  --danger-m: #FECACA;
  --danger-b: #FCA5A5;
  --warning: #D97706;
  --warning-l: #FFFBEB;
  --warning-m: #FDE68A;
  --success: #059669;
  --success-l: #ECFDF5;
  --success-m: #A7F3D0;
  --sidebar-w: 230px;
  --topbar-h: 60px;
  --radius: 10px;
  --radius-lg: 14px;
  --shadow-sm: 0 1px 3px rgba(0,0,0,.07);
  --shadow: 0 4px 14px rgba(0,0,0,.09);
  --shadow-lg: 0 8px 30px rgba(0,0,0,.12);
  --font: 'Plus Jakarta Sans', sans-serif;
  --mono: 'JetBrains Mono', monospace;
  --ease: cubic-bezier(.4,0,.2,1);
  --t: 160ms var(--ease);
}

body { font-family: var(--font); background: var(--bg); color: var(--text); }

/* ── App shell ── */
.pharma-app { display: flex; min-height: 100vh; }

/* ── Sidebar ── */
.sidebar {
  width: var(--sidebar-w);
  background: var(--primary);
  display: flex; flex-direction: column;
  position: fixed; top: 0; left: 0; bottom: 0;
  z-index: 200;
}
.sidebar-brand {
  padding: 20px 18px 22px;
  border-bottom: 1px solid rgba(255,255,255,.12);
}
.sidebar-brand-row {
  display: flex; align-items: center; gap: 10px;
}
.brand-icon {
  width: 38px; height: 38px; background: rgba(255,255,255,.2);
  border-radius: 10px; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.brand-name { font-size: 15px; font-weight: 800; color: #fff; letter-spacing: -.3px; }
.brand-sub { font-size: 11px; color: rgba(255,255,255,.55); font-weight: 400; margin-top: 1px; }

.sidebar-nav { padding: 14px 10px; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.sidebar-section-label {
  font-size: 10px; font-weight: 700; color: rgba(255,255,255,.4);
  letter-spacing: 1px; text-transform: uppercase;
  padding: 14px 8px 6px; margin-top: 6px;
}
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 8px;
  font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.7);
  cursor: pointer; transition: var(--t); border: none; background: none;
  width: 100%; text-align: left;
}
.nav-item:hover { background: rgba(255,255,255,.1); color: #fff; }
.nav-item.active { background: rgba(255,255,255,.18); color: #fff; font-weight: 600; }
.nav-item svg { flex-shrink: 0; opacity: .8; }
.nav-item.active svg { opacity: 1; }

.sidebar-footer {
  padding: 14px 14px 20px;
  border-top: 1px solid rgba(255,255,255,.12);
}
.sidebar-user {
  display: flex; align-items: center; gap: 10px;
}
.user-avatar {
  width: 36px; height: 36px; border-radius: 10px;
  background: rgba(255,255,255,.2);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; font-size: 13px; font-weight: 700; color: #fff;
}
.user-name { font-size: 13px; font-weight: 700; color: #fff; }
.user-role { font-size: 11px; color: rgba(255,255,255,.5); }

/* ── Main area ── */
.main-area {
  margin-left: var(--sidebar-w);
  flex: 1; display: flex; flex-direction: column;
}

/* ── Topbar ── */
.topbar {
  height: var(--topbar-h); background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center;
  padding: 0 24px; gap: 16px;
  position: sticky; top: 0; z-index: 100;
}
.search-bar {
  flex: 1; max-width: 520px;
  display: flex; align-items: center; gap: 10px;
  background: var(--surface2); border: 1.5px solid var(--border);
  border-radius: 8px; padding: 8px 14px;
  transition: var(--t);
}
.search-bar:focus-within {
  border-color: var(--primary); background: #fff;
  box-shadow: 0 0 0 3px var(--primary-l);
}
.search-bar input {
  border: none; background: none; outline: none;
  font-family: var(--font); font-size: 13px; color: var(--text); width: 100%;
}
.search-bar input::placeholder { color: var(--text-3); }

.topbar-spacer { flex: 1; }
.topbar-actions { display: flex; align-items: center; gap: 8px; }
.icon-btn {
  width: 34px; height: 34px; border-radius: 8px;
  background: var(--surface2); border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: var(--t); color: var(--text-2);
}
.icon-btn:hover { background: var(--bg); border-color: var(--border2); }
.notif-wrap { position: relative; }
.notif-dot {
  position: absolute; top: 5px; right: 6px;
  width: 7px; height: 7px; background: var(--danger);
  border-radius: 50%; border: 1.5px solid var(--surface);
}
.terminal-badge {
  display: flex; align-items: center; gap: 8px;
  padding: 0 12px; height: 34px; border-radius: 8px;
  background: var(--surface2); border: 1px solid var(--border);
  font-size: 12px; font-weight: 600;
}
.terminal-badge .online { color: var(--success); font-size: 11px; font-weight: 700; }

/* ── Page body ── */
.page-body { padding: 24px; display: flex; flex-direction: column; gap: 22px; }

/* ── Section header ── */
.section-hd {
  display: flex; align-items: center; justify-content: space-between;
}
.section-title {
  display: flex; align-items: center; gap: 10px;
  font-size: 17px; font-weight: 700; color: var(--text);
}
.action-required-badge {
  background: var(--danger); color: #fff;
  font-size: 11px; font-weight: 700; padding: 3px 10px;
  border-radius: 4px; letter-spacing: .4px;
  animation: pulse-badge 2.5s infinite;
}
@keyframes pulse-badge {
  0%,100% { opacity: 1; }
  50% { opacity: .7; }
}

/* ── Drug Interaction Cards ── */
.interaction-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px;
}
@media (max-width: 1000px) { .interaction-grid { grid-template-columns: 1fr; } }

.interaction-card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  border: 1.5px solid var(--border);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  display: flex; flex-direction: column;
  transition: var(--t);
}
.interaction-card:hover { box-shadow: var(--shadow); transform: translateY(-1px); }
.interaction-card.severe { border-top: 3px solid var(--danger); }
.interaction-card.moderate { border-top: 3px solid var(--warning); }

.ic-body { padding: 16px 18px; flex: 1; }
.ic-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 10px;
}
.ic-patient-id { font-family: var(--mono); font-size: 12px; color: var(--text-2); font-weight: 500; }
.severity-tag {
  font-size: 10.5px; font-weight: 700; padding: 2px 8px;
  border-radius: 4px; letter-spacing: .6px; text-transform: uppercase;
}
.severity-tag.severe { background: var(--danger-l); color: var(--danger); border: 1px solid var(--danger-m); }
.severity-tag.moderate { background: var(--warning-l); color: var(--warning); border: 1px solid var(--warning-m); }

.ic-drug-combo { font-size: 15px; font-weight: 700; color: var(--text); margin-bottom: 6px; }
.ic-desc { font-size: 12.5px; color: var(--text-2); line-height: 1.5; }

.ic-footer { padding: 0 18px 16px; }
.ic-btn {
  width: 100%; padding: 9px 0; border-radius: 7px;
  font-family: var(--font); font-size: 12px; font-weight: 700;
  letter-spacing: .5px; text-transform: uppercase;
  cursor: pointer; transition: var(--t); border: none;
}
.ic-btn.red { background: var(--danger); color: #fff; }
.ic-btn.red:hover { background: #B91C1C; }
.ic-btn.outline {
  background: var(--surface2); color: var(--text-2);
  border: 1.5px solid var(--border);
}
.ic-btn.outline:hover { background: var(--bg); border-color: var(--border2); color: var(--text); }

/* ── Content grid ── */
.content-grid {
  display: grid; grid-template-columns: 1fr 300px; gap: 20px; align-items: start;
}
@media (max-width: 1100px) { .content-grid { grid-template-columns: 1fr; } }

/* ── Pending Verifications ── */
.pend-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
}
.pend-header {
  padding: 18px 20px 14px;
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 1px solid var(--border);
}
.pend-title { font-size: 15px; font-weight: 700; }
.pend-actions { display: flex; gap: 8px; }
.filter-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 7px;
  border: 1.5px solid var(--border); background: var(--surface2);
  font-family: var(--font); font-size: 13px; font-weight: 500;
  color: var(--text-2); cursor: pointer; transition: var(--t);
}
.filter-btn:hover { background: var(--bg); border-color: var(--border2); }
.refresh-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 7px;
  border: none; background: var(--primary);
  font-family: var(--font); font-size: 13px; font-weight: 600;
  color: #fff; cursor: pointer; transition: var(--t);
}
.refresh-btn:hover { background: var(--primary-d); }
.refresh-btn svg { animation: none; }
.refresh-btn:active svg { animation: spin .6s linear; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Table ── */
.rx-table { width: 100%; border-collapse: collapse; }
.rx-table thead tr { border-bottom: 1px solid var(--border); }
.rx-table thead th {
  padding: 10px 14px;
  font-size: 11px; font-weight: 700; color: var(--text-3);
  text-align: left; letter-spacing: .6px; text-transform: uppercase;
}
.rx-table thead th:first-child { padding-left: 20px; }
.rx-table thead th:last-child { padding-right: 20px; }

.rx-table tbody tr {
  border-bottom: 1px solid var(--border);
  transition: var(--t); cursor: pointer;
}
.rx-table tbody tr:last-child { border-bottom: none; }
.rx-table tbody tr:hover { background: var(--surface2); }
.rx-table tbody td { padding: 14px 14px; font-size: 13px; vertical-align: middle; }
.rx-table tbody td:first-child { padding-left: 20px; }
.rx-table tbody td:last-child { padding-right: 20px; }

.rx-id {
  font-family: var(--mono); font-size: 12px; font-weight: 500;
  color: var(--primary); letter-spacing: -.2px;
}
.patient-cell { display: flex; align-items: center; gap: 10px; }
.p-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  background: var(--surface2); border: 1.5px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; color: var(--text-3);
}
.p-name { font-weight: 600; font-size: 13.5px; line-height: 1.2; }
.p-meta { font-size: 11.5px; color: var(--text-3); }
.med-name { font-weight: 600; font-size: 13px; }
.med-sig { font-size: 11.5px; color: var(--text-3); margin-top: 1px; }
.provider-name { color: var(--text-2); font-size: 13px; }
.rx-time { color: var(--text-3); font-size: 12.5px; white-space: nowrap; }

.row-actions { display: flex; align-items: center; gap: 8px; }
.reject-btn {
  width: 30px; height: 30px; border-radius: 7px;
  background: var(--danger-l); border: 1px solid var(--danger-m);
  color: var(--danger); cursor: pointer; transition: var(--t);
  display: flex; align-items: center; justify-content: center;
}
.reject-btn:hover { background: var(--danger-m); }
.verify-btn {
  padding: 7px 18px; border-radius: 7px;
  background: var(--primary); border: none;
  font-family: var(--font); font-size: 12.5px; font-weight: 700;
  color: #fff; cursor: pointer; transition: var(--t);
}
.verify-btn:hover { background: var(--primary-d); }

.table-footer {
  padding: 12px 20px;
  display: flex; align-items: center; justify-content: space-between;
  border-top: 1px solid var(--border);
}
.showing-label { font-size: 12.5px; color: var(--text-3); }
.view-all-link {
  font-size: 13px; font-weight: 600; color: var(--primary);
  cursor: pointer; transition: var(--t);
}
.view-all-link:hover { color: var(--primary-d); }

/* ── Inventory Alerts ── */
.inv-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
  overflow: hidden;
}
.inv-header {
  padding: 16px 18px 14px;
  border-bottom: 1px solid var(--border);
  font-size: 15px; font-weight: 700;
}
.inv-items { display: flex; flex-direction: column; }

.inv-item {
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
  cursor: pointer; transition: var(--t);
}
.inv-item:last-child { border-bottom: none; }
.inv-item:hover { background: var(--surface2); }

.inv-item-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 5px;
}
.inv-status-tag {
  font-size: 10px; font-weight: 700; letter-spacing: .5px;
  text-transform: uppercase;
}
.inv-status-tag.low { color: var(--danger); }
.inv-status-tag.expiring { color: var(--warning); }

.inv-sku { font-family: var(--mono); font-size: 11px; color: var(--text-3); }
.inv-drug-name { font-size: 14px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
.inv-sub {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 12px; color: var(--text-2);
}
.inv-remaining strong { color: var(--danger); }
.inv-expiry strong { color: var(--danger); }
.order-btn {
  font-size: 12px; font-weight: 700; color: var(--primary);
  background: none; border: none; cursor: pointer;
  transition: var(--t); padding: 0;
}
.order-btn:hover { color: var(--primary-d); text-decoration: underline; }
.inv-bar { height: 4px; background: var(--border); border-radius: 2px; margin-top: 8px; overflow: hidden; }
.inv-bar-fill { height: 100%; border-radius: 2px; background: var(--danger); }
.inv-bar-fill.warn { background: var(--warning); }

.inv-footer {
  padding: 12px 18px;
  border-top: 1px solid var(--border);
  text-align: center;
}
.inv-footer-link {
  font-size: 13px; font-weight: 600; color: var(--primary); cursor: pointer;
  transition: var(--t);
}
.inv-footer-link:hover { color: var(--primary-d); }
`;

/* ─── Icons ───────────────────────────────────────────────────────────────── */
const Ico = ({ path, size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d={path} />
  </svg>
);
const I = {
  rx:       "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  inv:      "M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16",
  hist:     "M12 8v4l3 3M3.05 11a9 9 0 1 0 .5-3.88",
  db:       "M12 2a9 3 0 019 3v14a9 3 0 01-18 0V5a9 3 0 019-3z",
  reports:  "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  settings: "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 8v4M12 16h.01",
  alert:    "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  search:   "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  bell:     "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  help:     "M12 2a10 10 0 100 20A10 10 0 0012 2zM9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01",
  refresh:  "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
  filter:   "M22 3H2l8 9.46V19l4 2v-8.54L22 3",
  user:     "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z",
  x:        "M18 6L6 18M6 6l12 12",
};

/* ─── Demo data ───────────────────────────────────────────────────────────── */
const INTERACTIONS = [
  { id: "a1", patientId: "#88219", severity: "severe",   drugs: "Warfarin + Fluconazole",      desc: "Increased risk of bleeding. Fluconazole inhibits Warfarin metabolism.", action: "REVIEW CONTRAINDICATION", style: "red" },
  { id: "a2", patientId: "#90112", severity: "moderate", drugs: "Lisinopril + Spironolactone", desc: "Risk of hyperkalemia. Monitor potassium levels closely.", action: "LOG NOTE & FLAG", style: "outline" },
  { id: "a3", patientId: "#77211", severity: "severe",   drugs: "Simvastatin + Clarithromycin",desc: "Risk of myopathy or rhabdomyolysis. High level interaction.", action: "CONTACT DOCTOR", style: "red" },
];

const QUEUE = [
  { id: "RX-44120", patient: "Robert Miller",  meta: "M, 64y", med: "Metformin 500mg",    sig: "BID x 30 days", provider: "Dr. J. Watson",  time: "2 min ago" },
  { id: "RX-44121", patient: "Alice Thompson", meta: "F, 28y", med: "Amoxicillin 250mg",  sig: "TID x 7 days",  provider: "Dr. S. Kahlon",  time: "12 min ago" },
  { id: "RX-44125", patient: "Mark Henderson", meta: "M, 45y", med: "Atorvastatin 40mg",  sig: "QD x 90 days",  provider: "Dr. B. Lee",     time: "18 min ago" },
];

const INVENTORY = [
  { id: "i1", status: "low",      sku: "SKU: 9022", name: "Levothyroxine 50mcg", sub: { label: "Remaining:", val: "12 tabs", pct: 8  }, },
  { id: "i2", status: "expiring", sku: "SKU: 3318", name: "Gabapentin 300mg",    sub: { label: "Expires:",   val: "Feb 15, 2024", pct: 55 }, },
  { id: "i3", status: "low",      sku: "SKU: 4125", name: "Sertraline 100mg",    sub: { label: "Remaining:", val: "4 tabs",  pct: 3  }, },
];

/* ─── Component ───────────────────────────────────────────────────────────── */
export const PharmacistDashboard = ({ prescriptions = [], user = { name: "Dr. Sarah Chen", role: "Lead Pharmacist" } }) => {
  const navigate = useNavigate();
  const [queue, setQueue] = useState(QUEUE);
  const [spinning, setSpinning] = useState(false);

  const pending = prescriptions.filter(p => p.status === "pending");
  const totalPending = pending.length || 14;

  const handleRefresh = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 700);
  };

  const handleVerify = (id) => {
    setQueue(q => q.filter(r => r.id !== id));
    navigate(`/prescription/${id}`);
  };

  const handleReject = (id) => {
    setQueue(q => q.filter(r => r.id !== id));
  };

  const initials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const navItems = [
    { label: "Prescription Queue", icon: I.rx,      active: true,  path: "/prescriptions-review" },
    { label: "Inventory",          icon: I.inv,     active: false, path: "/inventory" },
    { label: "Dispensing History", icon: I.hist,    active: false, path: "/dispensing-history" },
    { label: "Drug Database",      icon: I.db,      active: false, path: "/drug-database" },
  ];
  const mgmtItems = [
    { label: "Reports",        icon: I.reports,  path: "/reports" },
    { label: "System Settings",icon: I.settings, path: "/settings" },
  ];

  return (
    <>
      <style>{STYLES}</style>
      <div className="pharma-app">

        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="sidebar-brand-row">
              <div className="brand-icon">
                <Ico path={I.rx} size={20} color="#fff" />
              </div>
              <div>
                <div className="brand-name">PharmaFlow</div>
                <div className="brand-sub">Clinical EHR v2.4</div>
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            {navItems.map(n => (
              <button key={n.label} className={`nav-item${n.active ? " active" : ""}`}
                onClick={() => navigate(n.path)}>
                <Ico path={n.icon} size={16} />
                {n.label}
              </button>
            ))}
            <div className="sidebar-section-label">Management</div>
            {mgmtItems.map(n => (
              <button key={n.label} className="nav-item" onClick={() => navigate(n.path)}>
                <Ico path={n.icon} size={16} />
                {n.label}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="sidebar-user">
              <div className="user-avatar">{initials(user.name)}</div>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-role">{user.role}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="main-area">

          {/* Topbar */}
          <header className="topbar">
            <div className="search-bar">
              <Ico path={I.search} size={15} color="var(--text-3)" />
              <input placeholder="Search patients by name, ID, or medication history..." />
            </div>
            <div className="topbar-spacer" />
            <div className="topbar-actions">
              <div className="icon-btn notif-wrap">
                <Ico path={I.bell} size={16} />
                <span className="notif-dot" />
              </div>
              <div className="icon-btn">
                <Ico path={I.help} size={16} />
              </div>
              <div className="terminal-badge">
                <span style={{ color: "var(--text-2)", fontFamily: "var(--mono)", fontSize: 12 }}>Terminal A-12</span>
                <span className="online">● ONLINE</span>
              </div>
            </div>
          </header>

          {/* Page body */}
          <div className="page-body">

            {/* Critical Drug Interaction Alerts */}
            <div>
              <div className="section-hd" style={{ marginBottom: 14 }}>
                <div className="section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={I.alert} />
                  </svg>
                  Critical Drug Interaction Alerts
                </div>
                <span className="action-required-badge">3 ACTION REQUIRED</span>
              </div>

              <div className="interaction-grid">
                {INTERACTIONS.map(a => (
                  <div key={a.id} className={`interaction-card ${a.severity}`}>
                    <div className="ic-body">
                      <div className="ic-head">
                        <span className="ic-patient-id">PATIENT ID: {a.patientId}</span>
                        <span className={`severity-tag ${a.severity}`}>{a.severity.toUpperCase()}</span>
                      </div>
                      <div className="ic-drug-combo">{a.drugs}</div>
                      <div className="ic-desc">{a.desc}</div>
                    </div>
                    <div className="ic-footer">
                      <button className={`ic-btn ${a.style}`}>{a.action}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Two-column: queue + inventory */}
            <div className="content-grid">

              {/* Pending Verifications */}
              <div className="pend-card">
                <div className="pend-header">
                  <span className="pend-title">Pending Verifications</span>
                  <div className="pend-actions">
                    <button className="filter-btn">
                      <Ico path={I.filter} size={13} /> Filter
                    </button>
                    <button className="refresh-btn" onClick={handleRefresh}>
                      <Ico path={I.refresh} size={13}
                        style={spinning ? { animation: "spin .6s linear" } : {}} />
                      Refresh Queue
                    </button>
                  </div>
                </div>

                <table className="rx-table">
                  <thead>
                    <tr>
                      <th>Prescription ID</th>
                      <th>Patient</th>
                      <th>Medication</th>
                      <th>Provider</th>
                      <th>Time</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queue.map(rx => (
                      <tr key={rx.id}>
                        <td><span className="rx-id">{rx.id}</span></td>
                        <td>
                          <div className="patient-cell">
                            <div className="p-avatar">
                              <Ico path={I.user} size={15} />
                            </div>
                            <div>
                              <div className="p-name">{rx.patient}</div>
                              <div className="p-meta">{rx.meta}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="med-name">{rx.med}</div>
                          <div className="med-sig">{rx.sig}</div>
                        </td>
                        <td><span className="provider-name">{rx.provider}</span></td>
                        <td><span className="rx-time">{rx.time}</span></td>
                        <td>
                          <div className="row-actions">
                            <button className="reject-btn" onClick={() => handleReject(rx.id)}>
                              <Ico path={I.x} size={13} />
                            </button>
                            <button className="verify-btn" onClick={() => handleVerify(rx.id)}>
                              Verify
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {queue.length === 0 && (
                      <tr><td colSpan={6} style={{ textAlign: "center", padding: "28px", color: "var(--text-3)", fontSize: 13 }}>
                        All prescriptions verified ✓
                      </td></tr>
                    )}
                  </tbody>
                </table>

                <div className="table-footer">
                  <span className="showing-label">Showing {queue.length} of {totalPending} pending requests</span>
                  <span className="view-all-link" onClick={() => navigate("/prescriptions-review")}>
                    View all queue →
                  </span>
                </div>
              </div>

              {/* Inventory Alerts */}
              <div className="inv-card">
                <div className="inv-header">Inventory Alerts</div>
                <div className="inv-items">
                  {INVENTORY.map(item => (
                    <div className="inv-item" key={item.id} onClick={() => navigate("/inventory")}>
                      <div className="inv-item-head">
                        <span className={`inv-status-tag ${item.status}`}>
                          {item.status === "low" ? "LOW STOCK" : "EXPIRING SOON"}
                        </span>
                        <span className="inv-sku">{item.sku}</span>
                      </div>
                      <div className="inv-drug-name">{item.name}</div>
                      <div className="inv-sub">
                        <span className={item.status === "low" ? "inv-remaining" : "inv-expiry"}>
                          {item.sub.label} <strong>{item.sub.val}</strong>
                        </span>
                        <button className="order-btn">Order Now</button>
                      </div>
                      {item.status === "low" && (
                        <div className="inv-bar">
                          <div className="inv-bar-fill" style={{ width: `${item.sub.pct}%` }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="inv-footer">
                  <span className="inv-footer-link" onClick={() => navigate("/inventory")}>
                    View Full Inventory Report
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PharmacistDashboard;