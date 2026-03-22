import { useState, useContext, useEffect, } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';
import { prescriptionService, appointmentService, drugService } from '../services/api';

// ── Inline styles via a <style> tag injected once ──────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #F4F6FA;
    --surface: #FFFFFF;
    --surface2: #F9FAFB;
    --border: #E8ECF2;
    --text: #111827;
    --text-secondary: #6B7280;
    --text-muted: #9CA3AF;
    --primary: #2563EB;
    --primary-light: #EFF6FF;
    --primary-mid: #BFDBFE;
    --danger: #DC2626;
    --danger-light: #FEF2F2;
    --danger-mid: #FECACA;
    --warning: #D97706;
    --warning-light: #FFFBEB;
    --warning-mid: #FDE68A;
    --success: #059669;
    --success-light: #ECFDF5;
    --success-mid: #A7F3D0;
    --purple: #7C3AED;
    --purple-light: #F5F3FF;
    --radius-sm: 6px;
    --radius: 10px;
    --radius-lg: 16px;
    --shadow-sm: 0 1px 3px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.05);
    --shadow: 0 4px 12px rgba(0,0,0,.08);
    --shadow-lg: 0 8px 30px rgba(0,0,0,.1);
    --font: 'DM Sans', sans-serif;
    --mono: 'DM Mono', monospace;
    --transition: 150ms cubic-bezier(.4,0,.2,1);
  }

  body { font-family: var(--font); background: var(--bg); color: var(--text); }

  /* ── Layout ── */
  .phys-dash { display: flex; flex-direction: column; min-height: 100vh; }

  /* ── Top bar ── */
  .topbar {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 0 28px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky; top: 0; z-index: 100;
  }
  .topbar-logo {
    display: flex; align-items: center; gap: 10px;
  }
  .topbar-logo svg { color: var(--primary); }
  .topbar-logo span {
    font-size: 15px; font-weight: 700; letter-spacing: -.3px; color: var(--text);
  }
  .topbar-logo small {
    font-size: 11px; color: var(--text-secondary); font-weight: 400;
    margin-left: 4px; padding: 2px 8px; background: var(--bg);
    border-radius: 20px; border: 1px solid var(--border);
  }
  .topbar-right { display: flex; align-items: center; gap: 12px; }
  .topbar-status {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; color: var(--success); font-weight: 500;
  }
  .topbar-status span.dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--success); display: inline-block;
    box-shadow: 0 0 0 3px var(--success-mid);
    animation: pulse-dot 2s infinite;
  }
  @keyframes pulse-dot {
    0%,100% { box-shadow: 0 0 0 3px var(--success-mid); }
    50% { box-shadow: 0 0 0 5px rgba(5,150,105,.15); }
  }
  .topbar-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: linear-gradient(135deg, var(--primary), #1D4ED8);
    color: #fff; font-size: 13px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
  }
  .topbar-btn {
    background: var(--bg); border: 1px solid var(--border);
    border-radius: var(--radius-sm); padding: 6px 12px;
    font-size: 13px; font-weight: 500; color: var(--text-secondary);
    cursor: pointer; transition: var(--transition);
    display: flex; align-items: center; gap: 6px;
  }
  .topbar-btn:hover { background: #fff; color: var(--text); border-color: #cbd5e1; }

  /* ── Main area ── */
  .main { padding: 28px; display: flex; flex-direction: column; gap: 24px; }

  /* ── Page header ── */
  .page-header { display: flex; flex-direction: column; gap: 2px; }
  .page-header h1 { font-size: 22px; font-weight: 700; letter-spacing: -.4px; }
  .page-header p { font-size: 14px; color: var(--text-secondary); }

  /* ── Cards ── */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-sm);
  }
  .card-header {
    padding: 18px 20px 0;
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 16px;
  }
  .card-title {
    display: flex; align-items: center; gap: 8px;
    font-size: 15px; font-weight: 600; color: var(--text);
  }
  .card-title svg { color: var(--primary); }
  .card-link {
    font-size: 13px; font-weight: 500; color: var(--primary);
    cursor: pointer; text-decoration: none;
    display: flex; align-items: center; gap: 4px;
    transition: var(--transition);
  }
  .card-link:hover { color: #1D4ED8; }

  /* ── Alert banner ── */
  .alert-banner {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 20px;
    box-shadow: var(--shadow-sm);
  }
  .alert-banner-header {
    display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
  }
  .alert-banner-title {
    font-size: 15px; font-weight: 600; color: var(--text);
    display: flex; align-items: center; gap: 8px;
  }
  .badge {
    font-size: 11px; font-weight: 600; padding: 2px 8px;
    border-radius: 20px; letter-spacing: .2px;
  }
  .badge-danger { background: var(--danger); color: #fff; }
  .badge-warning { background: var(--warning-mid); color: #92400E; }
  .badge-info { background: var(--primary-mid); color: #1E40AF; }
  .badge-success { background: var(--success-mid); color: #065F46; }

  .alert-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  @media (max-width: 900px) { .alert-cards { grid-template-columns: 1fr; } }

  .alert-card {
    border-radius: var(--radius);
    padding: 14px 16px;
    border: 1.5px solid transparent;
    cursor: pointer;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
  }
  .alert-card::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0;
    width: 3px;
  }
  .alert-card.critical {
    background: var(--danger-light); border-color: var(--danger-mid);
  }
  .alert-card.critical::before { background: var(--danger); }
  .alert-card.high {
    background: var(--warning-light); border-color: var(--warning-mid);
  }
  .alert-card.high::before { background: var(--warning); }
  .alert-card.moderate {
    background: var(--primary-light); border-color: var(--primary-mid);
  }
  .alert-card.moderate::before { background: var(--primary); }
  .alert-card:hover { transform: translateY(-1px); box-shadow: var(--shadow); }

  .alert-card-head {
    display: flex; align-items: flex-start; gap: 10px; margin-bottom: 6px;
  }
  .alert-icon {
    width: 32px; height: 32px; border-radius: var(--radius-sm);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; font-size: 16px;
  }
  .alert-icon.critical { background: var(--danger); color: #fff; }
  .alert-icon.high { background: var(--warning); color: #fff; }
  .alert-icon.moderate { background: var(--primary); color: #fff; }

  .alert-card-body h4 {
    font-size: 13px; font-weight: 600; color: var(--text);
    margin-bottom: 2px;
  }
  .alert-card-body .issuer {
    font-size: 12px; color: var(--text-secondary);
    margin-bottom: 4px;
  }
  .alert-card-body .info {
    font-size: 12px; color: var(--danger); font-weight: 500;
  }
  .alert-card.high .info { color: var(--warning); }
  .alert-card.moderate .info { color: var(--primary); }

  /* ── Two column layout ── */
  .two-col { display: grid; grid-template-columns: 1fr 320px; gap: 20px; }
  @media (max-width: 1024px) { .two-col { grid-template-columns: 1fr; } }

  /* ── Appointments table ── */
  .appt-table { width: 100%; border-collapse: collapse; }
  .appt-table thead tr {
    border-bottom: 1px solid var(--border);
  }
  .appt-table thead th {
    padding: 0 12px 10px;
    font-size: 11px; font-weight: 600; color: var(--text-muted);
    text-align: left; letter-spacing: .5px; text-transform: uppercase;
  }
  .appt-table thead th:first-child { padding-left: 20px; }
  .appt-table thead th:last-child { padding-right: 20px; }

  .appt-table tbody tr {
    border-bottom: 1px solid var(--border);
    transition: var(--transition);
    cursor: pointer;
  }
  .appt-table tbody tr:last-child { border-bottom: none; }
  .appt-table tbody tr:hover { background: var(--surface2); }

  .appt-table tbody td {
    padding: 14px 12px;
    font-size: 13px; vertical-align: middle;
  }
  .appt-table tbody td:first-child { padding-left: 20px; }
  .appt-table tbody td:last-child { padding-right: 20px; }

  .appt-time {
    font-family: var(--mono); font-size: 12px; font-weight: 500;
    color: var(--text-secondary); white-space: nowrap;
  }
  .patient-cell { display: flex; align-items: center; gap: 10px; }
  .patient-avatar {
    width: 32px; height: 32px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 700; flex-shrink: 0;
  }
  .av-blue { background: #DBEAFE; color: #1D4ED8; }
  .av-green { background: #D1FAE5; color: #065F46; }
  .av-purple { background: #EDE9FE; color: #5B21B6; }
  .av-orange { background: #FEF3C7; color: #92400E; }
  .av-pink { background: #FCE7F3; color: #9D174D; }

  .patient-name { font-weight: 600; font-size: 13.5px; }
  .appt-reason { color: var(--text-secondary); font-size: 13px; }

  .status-pill {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 3px 10px; border-radius: 20px;
    font-size: 11px; font-weight: 600; letter-spacing: .3px;
    text-transform: uppercase;
  }
  .status-inroom { background: var(--success-light); color: var(--success); border: 1px solid var(--success-mid); }
  .status-checked { background: var(--primary-light); color: var(--primary); border: 1px solid var(--primary-mid); }
  .status-upcoming { background: var(--bg); color: var(--text-secondary); border: 1px solid var(--border); }

  .appt-more {
    background: none; border: none; cursor: pointer;
    color: var(--text-muted); padding: 4px 6px; border-radius: 6px;
    transition: var(--transition);
  }
  .appt-more:hover { background: var(--bg); color: var(--text); }

  /* ── Right sidebar ── */
  .sidebar-stack { display: flex; flex-direction: column; gap: 20px; }

  /* ── Recent patients ── */
  .recent-list { padding: 0 0 8px; }
  .recent-item {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 20px; cursor: pointer; transition: var(--transition);
    border-bottom: 1px solid var(--border);
  }
  .recent-item:last-child { border-bottom: none; }
  .recent-item:hover { background: var(--surface2); }
  .recent-left { display: flex; align-items: center; gap: 10px; }
  .recent-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: var(--bg); border: 1.5px solid var(--border);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .recent-name { font-size: 13.5px; font-weight: 600; color: var(--text); }
  .recent-id { font-size: 11.5px; color: var(--text-muted); margin-top: 1px; }
  .recent-chevron { color: var(--text-muted); font-size: 12px; }

  /* ── Engagement widget ── */
  .engagement-card {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
    border-radius: var(--radius-lg);
    padding: 20px;
    color: #fff;
    display: flex; align-items: center; justify-content: space-between;
    box-shadow: 0 6px 20px rgba(37,99,235,.35);
  }
  .engagement-label { font-size: 12px; font-weight: 500; opacity: .75; margin-bottom: 6px; }
  .engagement-pct { font-size: 38px; font-weight: 800; letter-spacing: -1.5px; line-height: 1; }
  .engagement-sub { font-size: 12px; opacity: .6; margin-top: 4px; }
  .bar-chart { display: flex; align-items: flex-end; gap: 4px; height: 48px; }
  .bar {
    width: 8px; border-radius: 3px;
    background: rgba(255,255,255,.35);
    transition: var(--transition);
  }
  .bar.active { background: rgba(255,255,255,.9); }
  .engagement-card:hover .bar { background: rgba(255,255,255,.5); }
  .engagement-card:hover .bar.active { background: #fff; }

  /* ── Quick actions ── */
  .quick-actions {
    display: flex; gap: 10px; padding: 0 20px 20px;
  }
  .qa-btn {
    flex: 1; padding: 10px 0; border-radius: var(--radius);
    font-size: 13px; font-weight: 600; cursor: pointer;
    border: 1.5px solid var(--border); background: var(--surface2);
    color: var(--text); transition: var(--transition);
    display: flex; flex-direction: column; align-items: center; gap: 5px;
  }
  .qa-btn:hover { background: var(--primary-light); border-color: var(--primary-mid); color: var(--primary); }
  .qa-btn svg { width: 18px; height: 18px; }
`;

// ── Icon helpers ──────────────────────────────────────────────────────────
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

const getInitials = (name = "") => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
const avColors = ["av-blue", "av-green", "av-purple", "av-orange", "av-pink"];
const avColor = (name = "") => avColors[name.charCodeAt(0) % avColors.length];

// ── Synthetic data ────────────────────────────────────────────────────────
const ALERTS_DEMO = [
  { _id: "a1", alertStatus: "critical", title: "Abnormal Lab Result", issuerName: "Sarah Jenkins", issuerType: "doctor", information: "Potassium: 6.2 mEq/L (Critical High)" },
  { _id: "a2", alertStatus: "high", title: "Urgent Message", issuerName: "Nurse Roberts", issuerType: "doctor", information: '"Mr. Henderson (Room 302) reporting chest pain…"' },
  { _id: "a3", alertStatus: "critical", title: "Imaging Alert", issuerName: "Robert Chen", issuerType: "patient", information: "Stat Head CT: Acute Subdural Hematoma" },
];

const APPTS_DEMO = [
  { _id: "ap1", time: "09:00 AM", patient: "Elena Martinez", initials: "EM", reason: "Post-Op Follow-up", status: "inroom" },
  { _id: "ap2", time: "10:15 AM", patient: "William Knight", initials: "WK", reason: "Chronic Pain Consultation", status: "checked" },
  { _id: "ap3", time: "11:00 AM", patient: "Alice Lawson", initials: "AL", reason: "Pre-Admission Testing", status: "upcoming" },
  { _id: "ap4", time: "01:30 PM", patient: "George Ramirez", initials: "GR", reason: "Wound Debridement", status: "upcoming" },
];

const RECENT_DEMO = [
  { id: "#44920", name: "David Thompson", last: "20m ago" },
  { id: "#11283", name: "Linda G. Miller", last: "1h ago" },
  { id: "#88321", name: "Kevin Spacey", last: "3h ago" },
  { id: "#99201", name: "Nancy Drew", last: "Yesterday" },
];

const BAR_HEIGHTS = [20, 32, 26, 42, 36, 48, 38];

const statusLabel = { inroom: "In Room", checked: "Checked In", upcoming: "Upcoming" };
const alertIconMap = { critical: "🧪", high: "💬", moderate: "🔬" };
const alertIcon2 = { critical: icons.lab, high: icons.msg, moderate: icons.scan };

// ── Component ─────────────────────────────────────────────────────────────
export const Dashboard2 = () => {
  const { user, logout } = useContext(AuthContext);
  // const user = { name: "Dr. Smith", role: "doctor" };
  const navigate = useNavigate();

  const [alerts] = useState(ALERTS_DEMO);
  // const [appointments] = useState(APPTS_DEMO);
  const [appointments, setAppointments] = useState([]);
  const [allAppointments, setAllAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recent] = useState(RECENT_DEMO);

  const urgentCount = alerts.filter(a => a.alertStatus === "critical").length;
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  useEffect(() => {
    if (user?.id) {
      loadAll();
    }
  }, [user?.id]);
    
      const loadAll = async () => {
        setLoading(true);
        try {
          const [rxRes,rxDate] = await Promise.all([
            appointmentService.getByDoctorId(user.id),
            appointmentService.getByDate(user.id)
          ]);
          setAppointments(rxRes.data.appointments);
          setAllAppointments(rxDate.data.appointments);
        } catch (err) {
          console.error('Error loading appointments here:', err);
        } finally {
          setLoading(false);
        }
      };

  return (
    <>
      <style>{STYLES}</style>
      <div className="phys-dash">

        {/* ── Top bar ── */}
        <header className="topbar">
          <div className="topbar-logo">
            <Icon d={icons.logo} size={20} />
            <span>Mater Dei EHR <small>Physician Portal</small></span>
          </div>
          <div className="topbar-right">
            <div className="topbar-status">
              <span className="dot" />
              Secure &amp; Online
            </div>
            <button className="topbar-btn" onClick={() => navigate && navigate('/notifications')}>
              <Icon d={icons.bell} size={14} />
              Alerts
              {urgentCount > 0 && (
                <span className="badge badge-danger" style={{ padding: "1px 6px", fontSize: "10px" }}>
                  {urgentCount}
                </span>
              )}
            </button>
            <div className="topbar-avatar">{getInitials(user.name)}</div>
            <button className="topbar-btn" onClick={(handleLogout) => navigate && navigate('/login')}>
              <Icon d={icons.logout} size={14} />
              Logout
            </button>
          </div>
        </header>

        {/* ── Main content ── */}
        <main className="main">

          {/* Page header */}
          <div className="page-header">
            <h1>Physician Dashboard</h1>
            <p>Good morning, {user.name}. You have {appointments.length} appointments scheduled today — {today}.</p>
          </div>

          {/* Critical Alerts */}
          <div className="alert-banner">
            <div className="alert-banner-header">
              <div className="alert-banner-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icons.alert} />
                </svg>
                Critical Alerts
                <span className="badge badge-danger">{urgentCount} Urgent</span>
              </div>
            </div>
            <div className="alert-cards">
              {alerts.map(a => (
                <div key={a._id} className={`alert-card ${a.alertStatus}`}>
                  <div className="alert-card-head">
                    <div className={`alert-icon ${a.alertStatus}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={alertIcon2[a.alertStatus] || icons.alert} />
                      </svg>
                    </div>
                    <div className="alert-card-body">
                      <h4>{a.title}</h4>
                      <div className="issuer">
                        {a.alertStatus === "high" ? "From:" : "Patient:"} <strong>{a.issuerName}</strong>
                      </div>
                      <div className="info">{a.information}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Two-column section */}
          <div className="two-col">

            {/* Today's Appointments */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">
                  <Icon d={icons.calendar} size={16} />
                  Today's Appointments
                </div>
                <span className="card-link">
                  View Full Schedule <Icon d={icons.chevronRight} size={14} />
                </span>
              </div>

              {/* Quick actions */}
              <div className="quick-actions">
                <button className="qa-btn" onClick={() => navigate && navigate('/create-patient')}>
                  <Icon d={icons.plus} size={18} />
                  New Patient
                </button>
                <button className="qa-btn" onClick={() => navigate && navigate('/create-prescription')}>
                  <Icon d={icons.pill} size={18} />
                  Prescription
                </button>
              </div>

              <table className="appt-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Patient</th>
                    <th>Reason for Visit</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(appt => (
                    <tr key={appt._id}>
                      <td><div className="appt-time">{appt.time}</div></td>
                      <td>
                        <div className="patient-cell">
                          <div className={`patient-avatar ${avColor(appt.patient)}`}>
                            {getInitials(appt.patient)}
                          </div>
                          <span className="patient-name">{appt.patient}</span>
                        </div>
                      </td>
                      <td><span className="appt-reason">{appt.reason}</span></td>
                      <td>
                        <span className={`status-pill status-${appt.status}`}>
                          {statusLabel[appt.status]}
                        </span>
                      </td>
                      <td>
                        <button className="appt-more">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <circle cx="12" cy="5" r="1" fill="currentColor" />
                            <circle cx="12" cy="12" r="1" fill="currentColor" />
                            <circle cx="12" cy="19" r="1" fill="currentColor" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right sidebar */}
            <div className="sidebar-stack">

              {/* Recently Accessed */}
              <div className="card">
                <div className="card-header">
                  <div className="card-title">
                    <Icon d={icons.clock} size={16} />
                    Recently Accessed
                  </div>
                </div>
                <div className="recent-list">
                  {recent.map(r => (
                    <div className="recent-item" key={r.id}>
                      <div className="recent-left">
                        <div className="recent-avatar">
                          <Icon d={icons.user} size={16} color="var(--text-muted)" />
                        </div>
                        <div>
                          <div className="recent-name">{r.name}</div>
                          <div className="recent-id">ID: {r.id} · Last view: {r.last}</div>
                        </div>
                      </div>
                      <Icon d={icons.chevronRight} size={14} color="var(--text-muted)" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Patient Engagement */}
              <div className="engagement-card">
                <div>
                  <div className="engagement-label">Patient Engagement</div>
                  <div className="engagement-pct">84%</div>
                  <div className="engagement-sub">Completion Rate</div>
                </div>
                <div className="bar-chart">
                  {BAR_HEIGHTS.map((h, i) => (
                    <div
                      key={i}
                      className={`bar${i === 6 ? " active" : ""}`}
                      style={{ height: h }}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </main>
      </div>
    </>
  );
};

export default Dashboard2;