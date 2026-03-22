import { useState, useEffect, useContext } from "react";
import { AuthContext } from '../context/AuthContext';
import { prescriptionService, patientService, drugService } from '../services/api';

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  root: { fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#f0f2f5", minHeight: "100vh", color: "#111827" },
  nav: { background: "white", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", height: "60px", position: "sticky", top: 0, zIndex: 100 },
  navLeft: { display: "flex", alignItems: "center", gap: "40px" },
  logo: { display: "flex", alignItems: "center", gap: "10px" },
  logoIcon: { width: "32px", height: "32px", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" },
  logoText: { fontSize: "16px", fontWeight: 700, color: "#111827" },
  navLinks: { display: "flex", gap: "4px" },
  navLink: { background: "none", border: "none", padding: "6px 12px", fontSize: "14px", fontWeight: 500, color: "#6b7280", cursor: "pointer", position: "relative", borderRadius: "6px", transition: "color 0.15s" },
  navLinkActive: { color: "#4f46e5" },
  navUnderline: { position: "absolute", bottom: "-14px", left: "12px", right: "12px", height: "2px", background: "#4f46e5", borderRadius: "1px" },
  navRight: { display: "flex", alignItems: "center", gap: "12px" },
  searchBar: { display: "flex", alignItems: "center", gap: "8px", background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "7px 14px", width: "220px", color: "#6b7280" },
  iconBtn: { background: "none", border: "none", cursor: "pointer", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", color: "#6b7280", position: "relative" },
  notifDot: { position: "absolute", top: "6px", right: "6px", width: "8px", height: "8px", background: "#ef4444", borderRadius: "50%", border: "2px solid white" },
  avatar: { width: "36px", height: "36px", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },

  main: { padding: "32px 40px", maxWidth: "1280px", margin: "0 auto" },
  heroRow: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "32px" },
  welcome: { fontSize: "26px", fontWeight: 700, margin: 0, color: "#111827" },
  welcomeSub: { margin: "4px 0 0", color: "#6b7280", fontSize: "14px" },
  messageBtn: { display: "flex", alignItems: "center", gap: "8px", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "white", border: "none", borderRadius: "10px", padding: "12px 22px", fontSize: "14px", fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 14px rgba(79,70,229,0.35)", transition: "transform 0.15s, box-shadow 0.15s", whiteSpace: "nowrap" },

  twoCol: { display: "grid", gridTemplateColumns: "1fr 320px", gap: "24px", alignItems: "start" },
  leftCol: { display: "flex", flexDirection: "column", gap: "28px" },
  rightCol: { display: "flex", flexDirection: "column", gap: "20px" },

  sectionHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" },
  sectionTitle: { fontSize: "16px", fontWeight: 700, margin: 0, display: "flex", alignItems: "center", gap: "8px" },
  countBadge: { background: "#4f46e5", color: "white", borderRadius: "99px", fontSize: "11px", fontWeight: 700, padding: "2px 8px", lineHeight: 1.4 },
  viewAll: { background: "none", border: "none", color: "#4f46e5", fontSize: "13px", fontWeight: 600, cursor: "pointer", padding: 0 },

  apptCard: { background: "white", borderRadius: "14px", padding: "24px", display: "flex", gap: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", transition: "box-shadow 0.2s", overflow: "hidden" },
  apptInfo: { flex: 1 },
  apptBadge: { display: "inline-flex", alignItems: "center", gap: "6px", background: "#eef2ff", color: "#4f46e5", fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", padding: "4px 10px", borderRadius: "6px", marginBottom: "12px" },
  apptName: { fontSize: "20px", fontWeight: 700, margin: "0 0 14px" },
  apptMeta: { display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" },
  apptMetaItem: { display: "flex", alignItems: "center", gap: "8px", color: "#6b7280", fontSize: "13px" },
  apptActions: { display: "flex", gap: "10px" },
  btnPrimary: { background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "white", border: "none", borderRadius: "8px", padding: "10px 20px", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "transform 0.15s, box-shadow 0.15s" },
  btnGhost: { background: "white", color: "#374151", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "10px 20px", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "background 0.15s" },
  apptIllustration: { width: "140px", flexShrink: 0, background: "linear-gradient(135deg,#0d9488,#059669)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
  apptIllInner: { display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" },
  clinicLabel: { color: "rgba(255,255,255,0.8)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em" },

  rxList: { display: "flex", flexDirection: "column", gap: "10px" },
  rxCard: { background: "white", borderRadius: "12px", padding: "16px", display: "flex", alignItems: "center", gap: "14px", cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", transition: "transform 0.15s, box-shadow 0.2s", animation: "fadeSlideUp 0.4s both" },
  rxIconWrap: { width: "42px", height: "42px", background: "#eef2ff", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", color: "#4f46e5", flexShrink: 0 },
  rxBody: { flex: 1, minWidth: 0 },
  rxTop: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px", gap: "8px" },
  rxDiagnosis: { fontSize: "15px", fontWeight: 700, margin: 0 },
  statusBadge: { fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", whiteSpace: "nowrap" },
  rxMeta: { display: "flex", alignItems: "center", gap: "6px", color: "#6b7280", fontSize: "12px", margin: "0 0 4px" },
  rxMeds: { display: "flex", alignItems: "center", gap: "6px", color: "#6b7280", fontSize: "12px", margin: 0 },
  rxMedNames: { color: "#374151" },

  resultRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  resultCard: { background: "white", borderRadius: "12px", padding: "16px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", cursor: "pointer", transition: "box-shadow 0.2s" },
  resultIcon: { width: "42px", height: "42px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  resultInfo: { flex: 1, display: "flex", flexDirection: "column", gap: "2px" },
  resultType: { fontSize: "10px", fontWeight: 700, color: "#9ca3af", letterSpacing: "0.07em" },
  resultName: { fontSize: "14px", fontWeight: 700, color: "#111827" },
  resultDate: { fontSize: "11px", color: "#9ca3af" },

  sideCard: { background: "white", borderRadius: "14px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
  sideCardHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" },
  sideCardTitle: { fontSize: "15px", fontWeight: 700, margin: 0 },
  medRow: { display: "flex", alignItems: "flex-start", gap: "12px", padding: "12px 0", borderBottom: "1px solid #f3f4f6" },
  medDot: { fontSize: "18px", fontWeight: 700, lineHeight: 1, minWidth: "22px", textAlign: "center", marginTop: "2px" },
  medInfo: { display: "flex", flexDirection: "column", gap: "3px" },
  medName: { fontSize: "14px", fontWeight: 700, color: "#111827" },
  medSchedule: { fontSize: "12px", color: "#9ca3af" },
  medTag: { fontSize: "10px", fontWeight: 700, letterSpacing: "0.05em", padding: "2px 7px", borderRadius: "5px", display: "inline-block", width: "fit-content", marginTop: "2px" },
  addMedBtn: { width: "100%", marginTop: "14px", border: "1.5px dashed #d1d5db", background: "transparent", borderRadius: "8px", padding: "10px", fontSize: "13px", fontWeight: 600, color: "#6b7280", cursor: "pointer", transition: "border-color 0.15s, color 0.15s" },

  resourceRow: { display: "flex", alignItems: "center", gap: "12px", width: "100%", background: "none", border: "none", padding: "10px 0", borderBottom: "1px solid #f3f4f6", cursor: "pointer", textAlign: "left", color: "#374151", transition: "color 0.15s" },
  resourceIcon: { color: "#6b7280" },
  resourceLabel: { flex: 1, fontSize: "13px", fontWeight: 500 },

  emptyState: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px 24px',
  gap: '8px',
  color: '#9ca3af',
},
emptyTitle: {
  fontSize: '16px',
  fontWeight: '600',
  color: '#6b7280',
  margin: 0,
},
emptySubtitle: {
  fontSize: '14px',
  color: '#9ca3af',
  margin: 0,
  textAlign: 'center',
},
};

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .message-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(79,70,229,0.45) !important; }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(79,70,229,0.35); }
  .btn-ghost:hover { background: #f9fafb !important; }
  .appt-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.1) !important; }
  .rx-card:hover { transform: translateX(3px); box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important; }
  .result-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important; }
  .add-med-btn:hover { border-color: #4f46e5 !important; color: #4f46e5 !important; }
  .resource-row:hover { color: #4f46e5 !important; }
  .icon-btn:hover { background: #f3f4f6 !important; }
`;

// ─── Icons ───────────────────────────────────────────────────────────────────
const CalIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
const PinIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
const UserIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const PillIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M10.5 21a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z" />
    <path d="m5.5 10 10 4" />
  </svg>
);
const MicroscopeIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M6 18h12M6 22h12M9 18v-7a4 4 0 0 1 8 0v7" />
    <circle cx="13" cy="7" r="2" />
  </svg>
);
const EyeIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const BellIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const SearchIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);
const ChevronRightIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
const FileIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);
const CreditCardIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <rect x="1" y="4" width="22" height="16" rx="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);
const MessageIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
const ClipboardIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
    <rect x="9" y="3" width="6" height="4" rx="1" />
  </svg>
);
const Icon = ({ d, size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d={d} />
  </svg>
);
const icons = {
  logo: "M22 12h-4l-3 9L9 3l-3 9H2",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z",
  calendar: "M3 4h18v18H3zM16 2v4M8 2v4M3 10h18",
  clock: "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 6v6l4 2",
  chevronRight: "M9 18l6-6-6-6",
  more: "M12 5v.01M12 12v.01M12 19v.01",
  plus: "M12 5v14M5 12h14",
  pill: "M10.5 20H4a2 2 0 01-2-2V6a2 2 0 012-2h6.5M13.5 4H20a2 2 0 012 2v12a2 2 0 01-2 2h-6.5M12 4v16",
  alert: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  lab: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v11m0 0a5 5 0 005 5 5 5 0 005-5M9 14H3",
  msg: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  scan: "M3 9V5a2 2 0 012-2h4M3 15v4a2 2 0 002 2h4M15 3h4a2 2 0 012 2v4M15 21h4a2 2 0 002-2v-4",
  bars: "M18 20V10M12 20V4M6 20v-6",
};

// ─── Status badge helper ──────────────────────────────────────────────────────
const STATUS_CONFIG = {
  active: { label: "Active", color: "#10b981", bg: "#d1fae5" },
  refill_needed: { label: "Refill Needed", color: "#f59e0b", bg: "#fef3c7" },
  inactive: { label: "Inactive", color: "#6b7280", bg: "#f3f4f6" },
  completed: { label: "Completed", color: "#3b82f6", bg: "#dbeafe" },
};

// ─── Main Dashboard Component ─────────────────────────────────────────────────
export const HealthDashboard = ({ name = "Sarah",}) =>{
 
  const [activeNav, setActiveNav] = useState("Overview");
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navItems = ["Overview", "Records", "Appointments", "Labs", "Messages"];

  const navigate = (path) => console.log("Navigate to:", path);

  useEffect(() => {
      loadAll();
    }, []);
  
    const loadAll = async () => {
      setLoading(true);
      console.log`"UserID: ${user}`;
      try {
        const [rxRes] = await Promise.all([
          prescriptionService.getByPatient(user.id),
        ]);
        setPrescriptions(rxRes.data.prescriptions);
      } catch (err) {
        console.error('Error loading prescriptions:', err);
      } finally {
        setLoading(false);
      }
    };

  return (
    <div style={styles.root}>
      <style>{globalCSS}</style>

      {/* ── Nav ── */}
      <nav style={styles.nav}>
        <div style={styles.navLeft}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.2}>
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span style={styles.logoText}>HealthPortal</span>
          </div>
          <div style={styles.navLinks}>
            {navItems.map((item) => (
              <button
                key={item}
                style={{
                  ...styles.navLink,
                  ...(activeNav === item ? styles.navLinkActive : {}),
                }}
                onClick={() => setActiveNav(item)}
              >
                {item}
                {activeNav === item && <span style={styles.navUnderline} />}
              </button>
            ))}
          </div>
        </div>
        <div style={styles.navRight}>
          <div style={styles.searchBar}>
            <SearchIcon />
            <span style={{ color: "#9ca3af", fontSize: "14px" }}>Search records...</span>
          </div>
          <button style={styles.iconBtn} className="icon-btn">
            <BellIcon />
            <span style={styles.notifDot} />
          </button>
          <button className="topbar-btn" onClick={(handleLogout) => navigate && navigate('/login')}>
              <Icon d={icons.logout} size={14} />
              Logout
            </button>
        </div>
      </nav>

      {/* ── Page Body ── */}
      <main style={styles.main}>
        {/* Hero row */}
        <div style={styles.heroRow}>
          <div>
            <h1 style={styles.welcome}>Welcome back, {name}</h1>
            <p style={styles.welcomeSub}>Here's a summary of your health activity this week.</p>
          </div>
          <button style={styles.messageBtn} className="message-btn">
            <MessageIcon />
            Message Your Provider
          </button>
        </div>

        {/* ── Two-column layout ── */}
        <div style={styles.twoCol}>
          {/* LEFT column */}
          <div style={styles.leftCol}>

            {/* Next Appointment */}
            <section>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Your Next Appointment</h2>
                <button style={styles.viewAll}>View All</button>
              </div>
              <div style={styles.apptCard} className="appt-card">
                <div style={styles.apptInfo}>
                  <span style={styles.apptBadge}>
                    <CalIcon /> IN 3 DAYS
                  </span>
                  <h3 style={styles.apptName}>Annual Physical Exam</h3>
                  <div style={styles.apptMeta}>
                    <span style={styles.apptMetaItem}><CalIcon /> Tuesday, Oct 24 • 10:00 AM</span>
                    <span style={styles.apptMetaItem}><UserIcon /> Dr. Sarah Smith, MD</span>
                    <span style={styles.apptMetaItem}><PinIcon /> Main Campus – Building B, Suite 402</span>
                  </div>
                  <div style={styles.apptActions}>
                    <button style={styles.btnPrimary} className="btn-primary">Check In Online</button>
                    <button style={styles.btnGhost} className="btn-ghost">Reschedule</button>
                  </div>
                </div>
                <div style={styles.apptIllustration}>
                  <div style={styles.apptIllInner}>
                    <svg width="52" height="52" fill="none" viewBox="0 0 24 24" stroke="rgba(255,255,255,0.9)" strokeWidth={1.4}>
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    <span style={styles.clinicLabel}>CLINIC</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Prescriptions */}
            <section>
              <div style={styles.rxList}>
                {setPrescriptions.length === 0 ? (
                  <div style={styles.emptyState}>
                    <PillIcon />
                    <p style={styles.emptyTitle}>No prescriptions yet</p>
                    <p style={styles.emptySubtitle}>Your prescriptions will appear here once a doctor issues them.</p>
                  </div>
                ) : (
                  prescriptions.map((rx, i) => {
                    const sc = STATUS_CONFIG[rx.status] || STATUS_CONFIG.inactive;
                    return (
                      <div
                        key={rx._id}
                        style={{ ...styles.rxCard, animationDelay: `${i * 80}ms` }}
                        className="rx-card"
                        onClick={() => navigate(`/prescription/${rx._id}`)}
                      >
                        <div style={styles.rxIconWrap}>
                          <PillIcon />
                        </div>
                        <div style={styles.rxBody}>
                          <div style={styles.rxTop}>
                            <h4 style={styles.rxDiagnosis}>{rx.diagnosis}</h4>
                            <span style={{ ...styles.statusBadge, color: sc.color, background: sc.bg }}>
                              {sc.label}
                            </span>
                          </div>
                          <p style={styles.rxMeta}>
                            <UserIcon />
                            {rx.prescriber?.name}
                          </p>
                          <p style={styles.rxMeds}>
                            <PillIcon />
                            {rx.medications?.length || 0} medication{rx.medications?.length !== 1 ? "s" : ""}
                            {rx.medications?.length > 0 && (
                              <span style={styles.rxMedNames}>
                                : {rx.medications.map((m) => m.name).join(", ")}
                              </span>
                            )}
                          </p>
                        </div>
                        <ChevronRightIcon />
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            {/* Recent Results */}
            <section>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Recent Results</h2>
                <button style={styles.viewAll}>View Lab History</button>
              </div>
              <div style={styles.resultRow}>
                {[
                  { icon: <MicroscopeIcon />, color: "#6366f1", bg: "#eef2ff", type: "METABOLIC PANEL", result: "Normal Range", date: "Released Oct 12, 2023" },
                  { icon: <EyeIcon />, color: "#ec4899", bg: "#fce7f3", type: "CHEST X-RAY", result: "Physician Noted", date: "Released Oct 08, 2023" },
                ].map((r, i) => (
                  <div key={i} style={styles.resultCard} className="result-card">
                    <div style={{ ...styles.resultIcon, color: r.color, background: r.bg }}>
                      {r.icon}
                    </div>
                    <div style={styles.resultInfo}>
                      <span style={styles.resultType}>{r.type}</span>
                      <span style={styles.resultName}>{r.result}</span>
                      <span style={styles.resultDate}>{r.date}</span>
                    </div>
                    <ChevronRightIcon />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT column */}
          <div style={styles.rightCol}>
            {/* Medications */}
            <div style={styles.sideCard}>
              <div style={styles.sideCardHeader}>
                <h3 style={styles.sideCardTitle}>Medications</h3>
                <button style={styles.iconBtn} className="icon-btn">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </button>
              </div>
              {[
                { name: "Lisinopril 10mg", schedule: "Daily – Morning", tag: { label: "REFILLS: 2", color: "#6366f1", bg: "#eef2ff" }, icon: "✓", iconColor: "#10b981" },
                { name: "Atorvastatin 20mg", schedule: "Daily – Bedtime", tag: { label: "REFILL SOON", color: "#dc2626", bg: "#fee2e2" }, icon: "↺", iconColor: "#f59e0b" },
                { name: "Vitamin D3", schedule: "Weekly – Sunday", tag: { label: "Request Refill", color: "#6366f1", bg: "transparent", link: true }, icon: "○", iconColor: "#d1d5db" },
              ].map((med, i) => (
                <div key={i} style={styles.medRow}>
                  <span style={{ ...styles.medDot, color: med.iconColor }}>{med.icon}</span>
                  <div style={styles.medInfo}>
                    <span style={styles.medName}>{med.name}</span>
                    <span style={styles.medSchedule}>{med.schedule}</span>
                    <span style={{
                      ...styles.medTag,
                      color: med.tag.color,
                      background: med.tag.bg,
                      textDecoration: med.tag.link ? "underline" : "none",
                      cursor: med.tag.link ? "pointer" : "default",
                      border: med.tag.link ? "none" : undefined,
                      padding: med.tag.link ? "0" : undefined,
                    }}>
                      {med.tag.label}
                    </span>
                  </div>
                </div>
              ))}
              <button style={styles.addMedBtn} className="add-med-btn">+ Add Medication</button>
            </div>

            {/* Health Resources */}
            <div style={styles.sideCard}>
              <h3 style={{ ...styles.sideCardTitle, textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.08em", marginBottom: "16px" }}>
                Health Resources
              </h3>
              {[
                { icon: <FileIcon />, label: "Download My Records" },
                { icon: <CreditCardIcon />, label: "Billing & Payments" },
                { icon: <ClipboardIcon />, label: "Care Summary" },
              ].map((res, i) => (
                <button key={i} style={styles.resourceRow} className="resource-row">
                  <span style={styles.resourceIcon}>{res.icon}</span>
                  <span style={styles.resourceLabel}>{res.label}</span>
                  <ChevronRightIcon />
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


export default HealthDashboard;