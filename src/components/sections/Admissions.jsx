import { Section, Container } from "../ui";

export default function Admissions() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section
      id="admissions"
      style={{
        background: "linear-gradient(135deg, #c9a84c 0%, #e2c27a 50%, #c9a84c 100%)",
      }}
    >
      <Container>
        <div style={{ textAlign: "center" }}>
          {/* Session badge */}
          <div style={sessionBadge}>2026 – 27</div>

          <h2 style={heading}>Admissions Now Open</h2>

          <p style={subtext}>
            Give your child the foundation they deserve. Join the Aggarsain
            family and begin a journey of excellence, values, and lifelong
            learning.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <DarkBtn onClick={() => scrollTo("contact")}>Apply Online</DarkBtn>
            <OutlineBtn>Download Form</OutlineBtn>
          </div>

          {/* Key admission facts */}
          <div style={factsRow}>
            {FACTS.map(({ icon, label }) => (
              <div key={label} style={factItem}>
                <span style={{ fontSize: 20 }}>{icon}</span>
                <span style={{ fontSize: 13, fontFamily: "var(--font-body)", fontWeight: 600, color: "#0a1628" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────────────────

const FACTS = [
  { icon: "📅", label: "Registrations Open" },
  { icon: "📋", label: "Limited Seats" },
  { icon: "🏫", label: "All Streams Available" },
  { icon: "📞", label: "Call for Enquiry" },
];

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function DarkBtn({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "#0a1628",
        color: "#fff",
        border: "none",
        borderRadius: 9999,
        padding: "14px 36px",
        fontSize: 14,
        fontWeight: 700,
        cursor: "pointer",
        fontFamily: "var(--font-body)",
        transition: "all 0.22s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#1e3260";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "#0a1628";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {children}
    </button>
  );
}

function OutlineBtn({ children }) {
  return (
    <button
      style={{
        background: "transparent",
        color: "#0a1628",
        border: "2px solid #0a1628",
        borderRadius: 9999,
        padding: "14px 36px",
        fontSize: 14,
        fontWeight: 700,
        cursor: "pointer",
        fontFamily: "var(--font-body)",
        transition: "all 0.22s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(10,22,60,0.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {children}
    </button>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────

const sessionBadge = {
  display: "inline-block",
  background: "rgba(10,22,60,0.14)",
  color: "#0a1628",
  borderRadius: 9999,
  padding: "5px 18px",
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  marginBottom: 20,
  fontFamily: "var(--font-body)",
  fontWeight: 700,
};

const heading = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
  fontWeight: 900,
  color: "#0a1628",
  marginBottom: 16,
};

const subtext = {
  color: "rgba(10,22,60,0.68)",
  fontSize: 16,
  maxWidth: 520,
  margin: "0 auto 36px",
  fontFamily: "var(--font-body)",
  lineHeight: 1.75,
};

const factsRow = {
  display: "flex",
  gap: 32,
  justifyContent: "center",
  flexWrap: "wrap",
  marginTop: 40,
  paddingTop: 32,
  borderTop: "1px solid rgba(10,22,60,0.12)",
};

const factItem = {
  display: "flex",
  alignItems: "center",
  gap: 8,
};
