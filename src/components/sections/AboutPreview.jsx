import { useInView } from "../../hooks/useInView";
import { Section, Container, Button } from "../ui";

const STATS = [
  { value: "43+", label: "Years of Excellence" },
  { value: "5000+", label: "Happy Students" },
];

export default function AboutPreview() {
  const [ref, inView] = useInView();

  return (
    <Section id="about" style={{ background: "#fff" }}>
      <Container>
        <div className="about-grid" ref={ref}>
          {/* ── Left: Text ── */}
          <div style={slideIn(inView, "left")}>
            <div style={tagPill}>Our Legacy</div>

            <h2 style={heading}>
              A Legacy of <br />
              <span style={{ color: "#c9a84c" }}>Academic Excellence</span>
            </h2>

            <p style={bodyText}>
              Aggarsain Public School, Kurukshetra, was established in April
              1981 under the aegis of the Maharaja Aggarsain Public School
              Society (Regd.). Founded by 21 philanthropists from Kurukshetra,
              the school was established with a vision to provide quality
              education to the children of this holy city.
            </p>

            <p style={{ ...bodyText, marginBottom: 36 }}>
              In 1987, the institution moved to its own building situated on a
              7-acre campus in the heart of the city. Today the school features
              a multi-storeyed campus with 105 well-furnished air-conditioned
              classrooms, an auditorium with seating capacity of around 2000, a
              well-equipped library, audio-visual rooms, modern laboratories,
              and extensive playgrounds.
            </p>

            <Button
              variant="dark"
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Read More →
            </Button>
          </div>

          {/* ── Right: Image + Stats ── */}
          <div style={{ ...slideIn(inView, "right"), position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
              alt="School campus"
              style={{
                width: "100%",
                borderRadius: 16,
                objectFit: "cover",
                height: 420,
                boxShadow: "var(--shadow-navy)",
              }}
            />

            {/* Stat badges */}
            {STATS.map((s, i) => (
              <StatBadge key={i} stat={s} index={i} />
            ))}
          </div>
        </div>
      </Container>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function StatBadge({ stat, index }) {
  const positions = [
    { bottom: -24, left: -24, bg: "#0a1628", textColor: "#c9a84c", subColor: "rgba(255,255,255,0.75)" },
    { top: -16, right: -16, bg: "#c9a84c", textColor: "#0a1628", subColor: "#0a1628" },
  ];
  const pos = positions[index];

  return (
    <div
      style={{
        position: "absolute",
        background: pos.bg,
        borderRadius: 12,
        padding: "18px 22px",
        boxShadow: "var(--shadow-lg)",
        ...pos,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: index === 0 ? 30 : 26,
          fontWeight: 900,
          color: pos.textColor,
          lineHeight: 1,
        }}
      >
        {stat.value}
      </div>
      <div style={{ color: pos.subColor, fontSize: 12, fontFamily: "var(--font-body)", marginTop: 4 }}>
        {stat.label}
      </div>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────

const slideIn = (inView, dir) => ({
  opacity: inView ? 1 : 0,
  transform: inView
    ? "translateX(0)"
    : dir === "left"
    ? "translateX(-40px)"
    : "translateX(40px)",
  transition: `all 0.8s ease ${dir === "right" ? "0.15s" : "0s"}`,
});

const tagPill = {
  display: "inline-block",
  background: "rgba(10,22,60,0.07)",
  color: "#0a1628",
  borderRadius: 9999,
  padding: "5px 16px",
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  marginBottom: 20,
  fontFamily: "var(--font-body)",
  fontWeight: 600,
};

const heading = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
  fontWeight: 800,
  color: "#0a1628",
  lineHeight: 1.2,
  marginBottom: 24,
};

const bodyText = {
  color: "#475569",
  lineHeight: 1.85,
  marginBottom: 16,
  fontFamily: "var(--font-body)",
  fontSize: 15,
};
