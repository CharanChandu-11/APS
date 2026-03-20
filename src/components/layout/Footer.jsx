import { useState } from "react";
// Combine them all into one line with the correct "../../" path:
import { QUICK_LINKS, ACADEMIC_LINKS, useSchoolInfo } from "../../data/constants";
import { Container } from "../ui";
import { Facebook, Twitter, Youtube, Instagram, MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";
const SOCIAL = [
  { label: "Facebook", icon: <Facebook size={16} /> },
  { label: "Twitter", icon: <Twitter size={16} /> },
  { label: "YouTube", icon: <Youtube size={16} /> },
  { label: "Instagram", icon: <Instagram size={16} /> },
];

export default function Footer() {
  const { SCHOOL_INFO } = useSchoolInfo();

  const scrollTo = (id) => {
    const slug = id.toLowerCase().replace(/\s+/g, "");
    const el = document.getElementById(slug);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#060f1f", color: "#fff", padding: "60px 0 20px" }}>
      <Container>
        <div className="footer-grid">
          <div>
            <div style={{ marginBottom: 20, display: "flex", alignItems: "center" }}>
              <img
                src="/logo.png"
                alt="School Logo"
                style={{
                  height: 52,
                  objectFit: "contain"
                }}
              />
            </div>
            <p style={{ color: "rgba(255,255,255,0.48)", fontSize: 14, lineHeight: 1.85, fontFamily: "var(--font-body)", maxWidth: 280 }}>
              Established in {SCHOOL_INFO.established || "1981"}, nurturing young minds with quality education, strong values, and holistic development for over four decades.
            </p>
          </div>

          <FooterLinkColumn title="Quick Links" links={QUICK_LINKS} onNav={scrollTo} />
          <FooterLinkColumn title="Academics" links={ACADEMIC_LINKS} onNav={scrollTo} />

          <div>
            <FooterHeading>Contact Info</FooterHeading>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, fontFamily: "var(--font-body)", lineHeight: 1.6 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 2, color: "#c9a84c" }} /> 
                <span>{SCHOOL_INFO.address}</span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <Phone size={16} style={{ flexShrink: 0, color: "#c9a84c" }} /> 
                <span>{SCHOOL_INFO.phone}</span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <Mail size={16} style={{ flexShrink: 0, color: "#c9a84c" }} /> 
                <span>{SCHOOL_INFO.email}</span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <Clock size={16} style={{ flexShrink: 0, color: "#c9a84c" }} /> 
                <span>{SCHOOL_INFO.hours}</span>
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginBottom: 12, fontFamily: "var(--font-body)", letterSpacing: 2, textTransform: "uppercase" }}>
                Follow Us
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {SOCIAL.map(({ label, icon }) => (
                  <SocialBtn key={label} icon={icon} label={label} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, fontFamily: "var(--font-body)" }}>
            © {new Date().getFullYear()} {SCHOOL_INFO.name}, {SCHOOL_INFO.city}. All rights reserved.
          </div>
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, fontFamily: "var(--font-body)" }}>
            CBSE Affiliated · Maharaja Aggarsain Public School Society (Regd.)
          </div>
        </div>
      </Container>

      <style>{`
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 48px; margin-bottom: 48px; }
        @media (max-width: 900px)  { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 520px)  { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}

function FooterHeading({ children }) {
  return (
    <h4 style={{ fontFamily: "var(--font-display)", fontSize: 16, color: "#c9a84c", marginBottom: 20 }}>
      {children}
    </h4>
  );
}

function FooterLinkColumn({ title, links, onNav }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      {links.map((l) => (
        <div key={l} style={{ marginBottom: 10 }}>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); onNav(l); }}
            style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.52)", fontSize: 13, fontFamily: "var(--font-body)", transition: "color 0.2s", textDecoration: "none" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.52)")}
          >
            <ChevronRight size={14} style={{ flexShrink: 0 }} /> {l}
          </a>
        </div>
      ))}
    </div>
  );
}

function SocialBtn({ icon, label }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 36, height: 36, borderRadius: "50%",
        background: hovered ? "#c9a84c" : "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.12)",
        color: hovered ? "#0a1628" : "#c9a84c",
        cursor: "pointer",
        transition: "all 0.22s ease",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      {icon}
    </button>
  );
}

const logoCircle = {
  width: 42, height: 42, borderRadius: "50%",
  background: "linear-gradient(135deg, #c9a84c, #e2c27a)",
  display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: 18, fontWeight: 900, color: "#0a1628",
  fontFamily: "var(--font-display)", flexShrink: 0,
};