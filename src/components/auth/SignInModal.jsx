import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ROLE_ROUTES = {
  super_admin: "/dashboard",
  admin:       "/dashboard",
  parent:      "/dashboard",
  student:     "/dashboard",
  teacher:     "/dashboard/teacher",
  employee:    "/dashboard/employee",
};

const ROLE_COLORS = { super_admin: "#4c1d95", admin: "#dc2626", teacher: "#059669", employee: "#d97706", parent: "#0891b2", student: "#2563eb" };
const ROLE_ICONS  = { super_admin: "👑", admin: "👨‍💼", teacher: "👨‍🏫", employee: "👨‍💻", parent: "👨‍👩‍👦", student: "🧑‍🎓" };

// ── TEST CREDENTIALS KEPT HERE FOR EASY ACCESS ──
const SEEDED_USERS = [
  { role: "super_admin", login: "superadmin", password: "password", name: "Super Admin" },
  { role: "admin",       login: "admin",      password: "password", name: "School Admin" },
  { role: "teacher",     login: "teacher",    password: "password", name: "John Teacher" },
  { role: "employee",    login: "employee",   password: "password", name: "Jane Employee" },
  { role: "parent",      login: "father",     password: "password", name: "Robert Parent" },
  { role: "student",     login: "student",    password: "password", name: "Tom Student" },
];

export default function SignInModal({ onClose }) {
  const { login, error, setError } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]       = useState({ loginId: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Calls the REAL backend API from AuthContext
    const result = await login(form.loginId, form.password);
    setLoading(false);
    
    if (result.success) {
      onClose();
      navigate(ROLE_ROUTES[result.role] || "/dashboard");
    }
  };

  // Auto-fills the form for testing!
  const fillSample = (u) => {
    setError("");
    setForm({ loginId: u.login, password: u.password });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 2000, backdropFilter: "blur(4px)" }}
      />

      {/* Modal */}
      <div style={{
        position: "fixed", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        zIndex: 2001, width: "min(520px, 95vw)",
        background: "#fff", borderRadius: 20,
        boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
        overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{ background: "linear-gradient(135deg,#0a1628,#1e3260)", padding: "28px 32px 24px", position: "relative" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.12)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>✕</button>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#e2c27a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 900, color: "#0a1628", fontFamily: "var(--font-display)" }}>A</div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "#fff" }}>Aggarsain Public School</div>
              <div style={{ fontSize: 10, color: "#c9a84c", letterSpacing: 2 }}>SCHOOL PORTAL</div>
            </div>
          </div>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: "var(--font-body)", marginTop: 10 }}>
            Sign in to access your personalised dashboard
          </p>
        </div>

        <div style={{ padding: "24px 32px 28px", maxHeight: "70vh", overflowY: "auto" }}>
          
          {/* Quick login buttons for testing */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "var(--font-body)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>
              Quick Login (Testing)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {SEEDED_USERS.map((sample) => {
                const color = ROLE_COLORS[sample.role];
                return (
                  <button key={sample.role} type="button" onClick={() => fillSample(sample)}
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, border: `1px solid ${color}30`, background: `${color}08`, cursor: "pointer", transition: "all 0.18s", fontFamily: "var(--font-body)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = `${color}18`; e.currentTarget.style.borderColor = color; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = `${color}08`; e.currentTarget.style.borderColor = `${color}30`; }}
                  >
                    <span style={{ fontSize: 18 }}>{ROLE_ICONS[sample.role]}</span>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color, textTransform: "capitalize" }}>{sample.role.replace("_", " ")}</div>
                      <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 1 }}>{sample.login}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
            <span style={{ fontSize: 12, color: "#94a3b8", fontFamily: "var(--font-body)" }}>or enter manually</span>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
          </div>

          <form onSubmit={handleSubmit}>
            <label style={lbl}>Email or Username</label>
            <input name="loginId" type="text" placeholder="Enter email or username"
              value={form.loginId} onChange={handleChange} required style={{ ...inp, marginBottom: 14 }} />

            <label style={lbl}>Password</label>
            <div style={{ position: "relative", marginBottom: 6 }}>
              <input name="password" type={showPass ? "text" : "password"} placeholder="Enter password"
                value={form.password} onChange={handleChange} required style={{ ...inp, paddingRight: 44 }} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#94a3b8", fontSize: 16 }}>
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>

            {error && (
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#dc2626", fontFamily: "var(--font-body)", marginBottom: 14, marginTop: 10 }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              style={{ width: "100%", background: loading ? "#94a3b8" : "linear-gradient(135deg,#0a1628,#1e3260)", color: "#fff", border: "none", borderRadius: 10, padding: "13px", fontSize: 14, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontFamily: "var(--font-body)", marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              {loading ? <><Spinner /> Signing in...</> : "Sign In →"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

function Spinner() {
  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} />
    </>
  );
}

const lbl = { display: "block", fontSize: 12, fontWeight: 600, color: "#374151", fontFamily: "var(--font-body)", marginBottom: 6, letterSpacing: 0.3 };
const inp = { display: "block", width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 14, fontFamily: "var(--font-body)", outline: "none", background: "#fafafa", boxSizing: "border-box" };