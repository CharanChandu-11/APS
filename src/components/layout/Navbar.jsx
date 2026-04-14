import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import SignInModal from "../auth/SignInModal";
import { NAV_LINKS } from "../../data/constants";
import { ChevronDown, LayoutDashboard, User as UserIcon, LogOut, LogIn, Menu, X } from "lucide-react";

const NAV_ROUTES = {
  Home: "/", About: "/about", Academics: "/academics",
  Activities: "/activities", Faculty: "/faculty",
  Admissions: "/admissions", Gallery: "/gallery", Contact: "/contact",
};

// Update to use the shared dashboard route
const ROLE_ROUTES = {
  super_admin: "/dashboard",
  admin:       "/dashboard",
  parent:      "/dashboard",
  student:     "/dashboard",
  teacher:     "/dashboard/teacher",
  employee:    "/dashboard/employee",
};

const ROLE_COLORS = { super_admin: "#4c1d95", admin: "#dc2626", teacher: "#059669", employee: "#d97706", parent: "#0891b2", student: "#2563eb" };

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [showSignIn, setShowSignIn]   = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [location.pathname]);

  const isActive = (link) => {
    const path = NAV_ROUTES[link];
    return path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <>
      <nav style={navStyle(scrolled)}>
        <div style={innerStyle}>
          {/* Logo */}
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <div style={logoCircle}>A</div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "#fff", lineHeight: 1.1 }}>Aggarsain Public School</div>
              <div style={{ fontSize: 10, color: "#c9a84c", letterSpacing: 2.5, textTransform: "uppercase" }}>Kurukshetra</div>
            </div>
          </Link>
          {/* Desktop nav links */}
          <div style={{ display: "flex", gap: 2, alignItems: "center" }} className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <Link key={link} to={NAV_ROUTES[link]} style={linkStyle(isActive(link))}
                onMouseEnter={(e) => { if (!isActive(link)) e.currentTarget.style.color = "#c9a84c"; }}
                onMouseLeave={(e) => { if (!isActive(link)) e.currentTarget.style.color = "rgba(255,255,255,0.82)"; }}
              >{link}</Link>
            ))}
          </div>

          {/* Right: auth area */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }} className="desktop-nav">
            {user ? (
              <div style={{ position: "relative" }}>
                {/* Avatar button */}
                <button onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 50, padding: "6px 14px 6px 8px", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                >
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: ROLE_COLORS[user.role] || "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{user.avatar}</div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#fff", fontFamily: "var(--font-body)", lineHeight: 1.2 }}>{user.name.split(" ")[0]}</div>
                    <div style={{ fontSize: 10, color: "#c9a84c", fontFamily: "var(--font-body)", textTransform: "capitalize" }}>{user.role.replace("_", " ")}</div>
                  </div>
                  <span style={{ color: "rgba(255,255,255,0.6)", display: "flex", marginLeft: 2 }}><ChevronDown size={14} /></span>
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <>
                    <div onClick={() => setDropdownOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 99 }} />
                    <div style={{ position: "absolute", top: "calc(100% + 10px)", right: 0, background: "#fff", borderRadius: 14, boxShadow: "0 12px 40px rgba(0,0,0,0.18)", minWidth: 200, overflow: "hidden", zIndex: 100, border: "1px solid #f1f5f9" }}>
                      <div style={{ padding: "16px 18px", borderBottom: "1px solid #f1f5f9", background: "#f8faff" }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#0a1628", fontFamily: "var(--font-body)" }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "var(--font-body)", marginTop: 2 }}>{user.email}</div>
                        <div style={{ display: "inline-block", background: `${ROLE_COLORS[user.role] || "#94a3b8"}15`, color: ROLE_COLORS[user.role] || "#94a3b8", fontSize: 10, padding: "2px 8px", borderRadius: 100, marginTop: 6, fontWeight: 700, fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: 1 }}>{user.role.replace("_", " ")}</div>
                      </div>
                      <DropdownItem icon={<LayoutDashboard size={16} />} label="My Dashboard" onClick={() => { setDropdownOpen(false); navigate(ROLE_ROUTES[user.role] || "/dashboard"); }} />
                      
                      {/* ADDED PROFILE NAVIGATION HERE */}
                      <DropdownItem icon={<UserIcon size={16} />} label="My Profile" onClick={() => { setDropdownOpen(false); navigate("/dashboard/profile"); }} />
                      
                      <div style={{ height: 1, background: "#f1f5f9" }} />
                      <DropdownItem icon={<LogOut size={16} />} label="Sign Out"     onClick={handleLogout} danger />
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button onClick={() => setShowSignIn(true)} style={signInBtnStyle}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; }}
              >
                <LogIn size={14} /> Sign In
              </button>
            )}
            <Link to="/admissions" style={applyBtnStyle} className="hide-mobile">Apply Now</Link>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={hamburgerStyle} className="show-mobile">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div style={{ background: "rgba(10,22,60,0.98)", padding: "12px 24px 28px", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
            {NAV_LINKS.map((link) => (
              <Link key={link} to={NAV_ROUTES[link]} style={{ display: "block", color: isActive(link) ? "#c9a84c" : "#fff", padding: "13px 0", fontSize: 15, fontFamily: "var(--font-body)", borderBottom: "1px solid rgba(255,255,255,0.07)", fontWeight: isActive(link) ? 600 : 400, textDecoration: "none" }}>
                {link}
              </Link>
            ))}
            <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {!user ? (
                <button onClick={() => { setMenuOpen(false); setShowSignIn(true); }}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, flex: 1, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", borderRadius: 10, padding: "11px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                  <LogIn size={16} /> Sign In
                </button>
              ) : (
                <>
                  <button onClick={() => { setMenuOpen(false); navigate(ROLE_ROUTES[user.role] || "/dashboard"); }}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, flex: 1, minWidth: "120px", background: "#c9a84c", border: "none", color: "#0a1628", borderRadius: 10, padding: "11px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                    <LayoutDashboard size={16} /> Dashboard
                  </button>
                  
                  {/* ADDED PROFILE NAVIGATION FOR MOBILE HERE */}
                  <button onClick={() => { setMenuOpen(false); navigate("/dashboard/profile"); }}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, flex: 1, minWidth: "100px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", borderRadius: 10, padding: "11px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                    <UserIcon size={16} /> Profile
                  </button>

                  <button onClick={handleLogout}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, flex: 1, minWidth: "100px", background: "rgba(220,38,38,0.2)", border: "1px solid rgba(220,38,38,0.4)", color: "#fca5a5", borderRadius: 10, padding: "11px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        <style>{`
          .desktop-nav a { text-decoration: none; }
          @media (max-width: 900px) { .desktop-nav { display: none !important; } .hide-mobile { display: none !important; } .show-mobile { display: flex !important; align-items: center; justify-content: center; } }
          @media (min-width: 901px) { .show-mobile { display: none !important; } }
        `}</style>
      </nav>

      {showSignIn && <SignInModal onClose={() => setShowSignIn(false)} />}
    </>
  );
}

function DropdownItem({ icon, label, onClick, danger }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "11px 18px", background: hovered ? (danger ? "#fef2f2" : "#f8faff") : "transparent", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "var(--font-body)", color: danger ? "#dc2626" : "#334155", textAlign: "left", transition: "background 0.15s" }}>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", color: danger ? "#dc2626" : "#64748b" }}>{icon}</span> {label}
    </button>
  );
}

const navStyle = (scrolled) => ({ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, transition: "all 0.4s ease", background: scrolled ? "rgba(10,22,60,0.97)" : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: scrolled ? "1px solid rgba(201,168,76,0.18)" : "none", boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.25)" : "none" });
const innerStyle   = { maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 };
const logoCircle   = { width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#e2c27a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 900, color: "#0a1628", fontFamily: "var(--font-display)", boxShadow: "0 0 0 3px rgba(201,168,76,0.25)", flexShrink: 0 };
const linkStyle = (active) => ({ padding: "6px 11px", borderRadius: 6, fontSize: 13, color: active ? "#c9a84c" : "rgba(255,255,255,0.82)", fontFamily: "var(--font-body)", fontWeight: active ? 600 : 400, borderBottom: active ? "2px solid #c9a84c" : "2px solid transparent", transition: "all 0.2s", textDecoration: "none", display: "inline-block" });
const signInBtnStyle = { display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.2s" };
const applyBtnStyle  = { background: "linear-gradient(135deg,#c9a84c,#e2c27a)", color: "#0a1628", border: "none", borderRadius: 6, padding: "9px 20px", fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 0.4, fontFamily: "var(--font-body)", textDecoration: "none" };
const hamburgerStyle = { display: "none", background: "none", border: "none", cursor: "pointer", color: "#fff" };