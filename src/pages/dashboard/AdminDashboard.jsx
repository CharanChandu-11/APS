import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { useDashboardData } from "../../hooks/useDashboardData";

const NAV = [
  { icon: "📊", label: "Overview",   path: "/dashboard/admin" },
  { icon: "🎓", label: "Admissions", path: "/dashboard/admin/admissions" },
  { icon: "👥", label: "Students",   path: "/dashboard/admin/students" },
  { icon: "👨‍🏫", label: "Faculty",    path: "/dashboard/admin/faculty" },
  { icon: "📢", label: "Notices",    path: "/dashboard/admin/notices" },
  { icon: "💰", label: "Fees",       path: "/dashboard/admin/fees" },
];

const ADMISSIONS = [
  { name: "Rohan Verma",    class: "VI",  date: "2026-03-12", status: "confirmed", fees: "Paid"    },
  { name: "Sneha Gupta",    class: "I",   date: "2026-03-11", status: "pending",   fees: "Pending" },
  { name: "Aman Sharma",    class: "XI",  date: "2026-03-10", status: "confirmed", fees: "Paid"    },
  { name: "Pooja Rani",     class: "IX",  date: "2026-03-09", status: "pending",   fees: "Partial" },
  { name: "Karan Malhotra", class: "IV",  date: "2026-03-08", status: "confirmed", fees: "Paid"    },
  { name: "Divya Singh",    class: "VII", date: "2026-03-07", status: "confirmed", fees: "Paid"    },
];

const FACULTY_LIST = [
  { name: "Mr. Ramesh Kumar",  dept: "Mathematics", role: "HOD",     exp: "20 yrs", status: "active" },
  { name: "Mrs. Priya Malhotra",dept: "Science",     role: "HOD",     exp: "18 yrs", status: "active" },
  { name: "Mrs. Kavita Singh",  dept: "Languages",   role: "HOD",     exp: "16 yrs", status: "active" },
  { name: "Mr. Deepak Sharma",  dept: "Commerce",    role: "Teacher", exp: "14 yrs", status: "active" },
  { name: "Ms. Ritu Arora",     dept: "Technology",  role: "Teacher", exp: "12 yrs", status: "active" },
  { name: "Mr. Vikram Bhatt",   dept: "Sports",      role: "Director",exp: "15 yrs", status: "active" },
];

const NOTICES = [
  { title: "Annual Sports Day – March 25",             date: "2026-03-10", audience: "All",       posted: "Principal" },
  { title: "Fee Submission Deadline Reminder",         date: "2026-03-08", audience: "Parents",   posted: "Accounts"  },
  { title: "Staff Meeting – March 15 at 3 PM",         date: "2026-03-07", audience: "Staff",     posted: "VP"        },
  { title: "Board Exam Schedule Released",             date: "2026-03-05", audience: "Class X/XII",posted: "Exam Cell" },
];

const FEE_DATA = [
  { class: "I–V",    collected: 185000, due: 12000, total: 197000 },
  { class: "VI–VIII",collected: 240000, due: 22000, total: 262000 },
  { class: "IX–X",   collected: 312000, due: 45000, total: 357000 },
  { class: "XI–XII", collected: 285000, due: 38000, total: 323000 },
];

const STATUS_MAP = {
  confirmed: { bg: "#f0fdf4", text: "#059669", border: "#bbf7d0" },
  pending:   { bg: "#fffbeb", text: "#d97706", border: "#fde68a" },
  Paid:      { bg: "#f0fdf4", text: "#059669", border: "#bbf7d0" },
  Pending:   { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
  Partial:   { bg: "#fffbeb", text: "#d97706", border: "#fde68a" },
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const [notice, setNotice] = useState({ title: "", audience: "All", message: "" });
  
  // Connect to the Live API Hook
  const { stats, loading } = useDashboardData();
  
  const totalCollected = FEE_DATA.reduce((a, f) => a + f.collected, 0);
  const totalDue       = FEE_DATA.reduce((a, f) => a + f.due, 0);

  return (
    <DashboardLayout title="Admin Dashboard" navItems={NAV}>

      <div style={tabBar}>
        {[["overview","📊","Overview"],["admissions","🎓","Admissions"],["faculty","👨‍🏫","Faculty"],["notices","📢","Notices"],["fees","💰","Fees"]].map(([k,icon,label]) => (
          <button key={k} onClick={() => setTab(k)} style={tabBtn(tab === k)}>{icon} {label}</button>
        ))}
      </div>

      {/* ════════════════ OVERVIEW ════════════════ */}
      {tab === "overview" && (
        <>
          {loading ? (
            <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8", fontFamily: "var(--font-body)" }}>
              Loading live stats...
            </div>
          ) : (
            <div style={grid("repeat(auto-fit,minmax(160px,1fr))", 16, 24)}>
              <Stat icon="👥" label="Total Students"  value={stats?.total_students || "0"}  color="#2563eb" sub="Active"   />
              <Stat icon="👨‍🏫" label="Teaching Staff"  value={stats?.total_teachers || "0"}  color="#059669" sub="Active"       />
              <Stat icon="🏫" label="Classes Today"   value={stats?.classes_today || "0"}   color="#7c3aed" sub="Running now"      />
              <Stat icon="💰" label="Fees Collected"  value={stats?.fees_collected ? `₹${stats.fees_collected}` : "₹0"} color="#d97706" sub="This month"       />
              <Stat icon="📝" label="New Admissions"  value={stats?.new_admissions || "0"}  color="#dc2626" sub="Pending"   />
              <Stat icon="⚠️" label="Pending Actions" value={stats?.pending_actions || "0"} color="#f59e0b" sub="Needs attention"  />
            </div>
          )}

          <div style={grid("1.2fr 1fr", 20)}>
            {/* Recent admissions */}
            <div style={card}>
              <SH>🎓 Recent Admissions</SH>
              {ADMISSIONS.slice(0, 5).map((a, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9", flexWrap: "wrap", gap: 6 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#0a1628" }}>{a.name}</div>
                    <div style={{ fontSize: 11, color: "#94a3b8" }}>Class {a.class} · {a.date}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Pill status={a.status} />
                    <Pill status={a.fees}   />
                  </div>
                </div>
              ))}
              <Lnk onClick={() => setTab("admissions")}>View all admissions →</Lnk>
            </div>

            {/* Quick actions */}
            <div style={card}>
              <SH>⚡ Quick Actions</SH>
              {[
                ["➕","New Admission",      "#2563eb"],
                ["📢","Post Notice",        "#7c3aed"],
                ["📊","Generate Report",    "#059669"],
                ["✉️","Send Circular",      "#d97706"],
                ["📅","Set Exam Schedule",  "#dc2626"],
                ["💳","Record Fee Payment", "#0891b2"],
              ].map(([icon, label, color]) => (
                <button key={label} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "10px 12px", borderRadius: 10, border: "none", background: `${color}08`, cursor: "pointer", marginBottom: 6, transition: "all 0.18s", fontFamily: "var(--font-body)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = `${color}18`)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = `${color}08`)}
                >
                  <span style={{ width: 32, height: 32, borderRadius: 8, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{icon}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#0a1628" }}>{label}</span>
                  <span style={{ marginLeft: "auto", color: "#94a3b8" }}>›</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ════════════════ ADMISSIONS ════════════════ */}
      {tab === "admissions" && (
        <div style={card}>
          <SH>🎓 Admission Applications — 2026–27</SH>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-body)" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #f1f5f9" }}>
                  {["#","Student Name","Class","Applied On","Status","Fees","Action"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ADMISSIONS.map((a, i) => (
                  <tr key={i}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f8faff")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    style={{ borderBottom: "1px solid #f8faff", transition: "background 0.15s" }}
                  >
                    <td style={{ padding: "12px", fontSize: 12, color: "#94a3b8" }}>{i + 1}</td>
                    <td style={{ padding: "12px", fontSize: 13, fontWeight: 700, color: "#0a1628" }}>{a.name}</td>
                    <td style={{ padding: "12px" }}><span style={{ background: "#0a162812", color: "#0a1628", borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 700 }}>Class {a.class}</span></td>
                    <td style={{ padding: "12px", fontSize: 12, color: "#64748b" }}>{a.date}</td>
                    <td style={{ padding: "12px" }}><Pill status={a.status} /></td>
                    <td style={{ padding: "12px" }}><Pill status={a.fees} /></td>
                    <td style={{ padding: "12px" }}>
                      <button style={{ background: "#0a1628", color: "#fff", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)" }}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ════════════════ FACULTY ════════════════ */}
      {tab === "faculty" && (
        <div style={card}>
          <SH>👨‍🏫 Faculty Overview</SH>
          <div style={grid("repeat(auto-fit,minmax(280px,1fr))", 16)}>
            {FACULTY_LIST.map((f, i) => (
              <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "18px 20px", background: "#f8faff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#0a1628", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#c9a84c", fontFamily: "var(--font-display)", fontWeight: 900 }}>
                    {f.name.split(" ").pop()[0]}
                  </div>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 100, background: "#f0fdf4", color: "#059669", fontWeight: 700, border: "1px solid #bbf7d0" }}>Active</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628", marginBottom: 2 }}>{f.name}</div>
                <div style={{ fontSize: 12, color: "#c9a84c", fontWeight: 600, marginBottom: 6 }}>{f.role} — {f.dept}</div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>Experience: {f.exp}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════ NOTICES ════════════════ */}
      {tab === "notices" && (
        <div style={grid("1fr 1.2fr", 20)}>
          {/* Post form */}
          <div style={card}>
            <SH>📢 Post New Notice</SH>
            <label style={lbl}>Notice Title</label>
            <input value={notice.title} onChange={(e) => setNotice((p) => ({ ...p, title: e.target.value }))} placeholder="Enter notice title" style={inp} />
            <label style={lbl}>Audience</label>
            <select value={notice.audience} onChange={(e) => setNotice((p) => ({ ...p, audience: e.target.value }))} style={{ ...inp, cursor: "pointer" }}>
              {["All","Students","Parents","Teachers","Staff","Class X/XII"].map((o) => <option key={o}>{o}</option>)}
            </select>
            <label style={lbl}>Message</label>
            <textarea value={notice.message} onChange={(e) => setNotice((p) => ({ ...p, message: e.target.value }))} placeholder="Write your notice here..." rows={5} style={{ ...inp, resize: "vertical" }} />
            <button style={submitBtn}>📢 Post Notice</button>
          </div>

          {/* Existing notices */}
          <div style={card}>
            <SH>📋 Recent Notices</SH>
            {NOTICES.map((n, i) => (
              <div key={i} style={{ padding: "14px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628", marginBottom: 6 }}>{n.title}</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, color: "#94a3b8" }}>📅 {n.date}</span>
                  <span style={{ fontSize: 11, color: "#2563eb", fontWeight: 600, background: "#eff6ff", padding: "1px 8px", borderRadius: 100 }}>👥 {n.audience}</span>
                  <span style={{ fontSize: 11, color: "#64748b" }}>By: {n.posted}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════ FEES ════════════════ */}
      {tab === "fees" && (
        <div style={card}>
          <SH>💰 Fee Collection Summary</SH>
          <div style={grid("repeat(auto-fit,minmax(240px,1fr))", 16, 20)}>
            {FEE_DATA.map((f, i) => {
              const pct = Math.round((f.collected / f.total) * 100);
              return (
                <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "18px 20px", background: "#f8faff" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color: "#0a1628", marginBottom: 14 }}>Class {f.class}</div>
                  <div style={grid("1fr 1fr", 10, 12)}>
                    <div><div style={{ fontSize: 11, color: "#94a3b8" }}>Collected</div><div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 800, color: "#059669" }}>₹{(f.collected / 1000).toFixed(0)}K</div></div>
                    <div><div style={{ fontSize: 11, color: "#94a3b8" }}>Pending</div><div  style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 800, color: "#dc2626" }}>₹{(f.due       / 1000).toFixed(0)}K</div></div>
                  </div>
                  <div style={{ height: 8, background: "#e2e8f0", borderRadius: 4 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: "#059669", borderRadius: 4 }} />
                  </div>
                  <div style={{ fontSize: 11, color: "#059669", fontWeight: 700, marginTop: 5 }}>{pct}% collected</div>
                </div>
              );
            })}
          </div>

          {/* Totals bar */}
          <div style={{ padding: "20px 24px", background: "linear-gradient(135deg,#0a1628,#1e3260)", borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12 }}>Total Collected This Month</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 900, color: "#c9a84c" }}>₹{(totalCollected / 100000).toFixed(1)} Lakhs</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12 }}>Total Pending</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 900, color: "#fca5a5" }}>₹{(totalDue / 1000).toFixed(0)}K</div>
            </div>
          </div>
        </div>
      )}

    </DashboardLayout>
  );
}

function Stat({ icon, label, value, color, sub }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", border: "1px solid #e2e8f0", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{icon}</div>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3 }}>{label}</div>
      {sub && <div style={{ fontSize: 10, color, fontWeight: 600, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function Pill({ status }) {
  const s = STATUS_MAP[status] || { bg: "#f1f5f9", text: "#64748b", border: "#e2e8f0" };
  return <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 100, background: s.bg, color: s.text, fontWeight: 700, border: `1px solid ${s.border}`, whiteSpace: "nowrap" }}>{status}</span>;
}

function SH({ children }) {
  return <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "#0a1628", marginBottom: 18, paddingBottom: 12, borderBottom: "2px solid #f1f5f9" }}>{children}</h3>;
}

function Lnk({ onClick, children }) {
  return <button onClick={onClick} style={{ background: "none", border: "none", color: "#2563eb", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", padding: "8px 0 0", display: "block" }}>{children}</button>;
}

const card      = { background: "#fff", borderRadius: 16, padding: "22px 24px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", marginBottom: 20 };
const tabBar    = { display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" };
const tabBtn    = (a) => ({ padding: "9px 18px", borderRadius: 9, border: "1px solid", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", background: a ? "#0a1628" : "#fff", color: a ? "#fff" : "#64748b", borderColor: a ? "#0a1628" : "#e2e8f0", transition: "all 0.18s" });
const grid      = (cols, gap, mb = 0) => ({ display: "grid", gridTemplateColumns: cols, gap, marginBottom: mb });
const lbl       = { display: "block", fontSize: 12, fontWeight: 600, color: "#374151", fontFamily: "var(--font-body)", marginBottom: 6, marginTop: 14 };
const inp       = { display: "block", width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 14, fontFamily: "var(--font-body)", outline: "none", background: "#fafafa", boxSizing: "border-box" };
const submitBtn = { width: "100%", background: "#0a1628", color: "#fff", border: "none", borderRadius: 10, padding: "13px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", marginTop: 16 };