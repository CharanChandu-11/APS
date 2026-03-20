import { useInView } from "../../hooks/useInView";
import { HIGHLIGHTS } from "../../data/constants";
import { Section, Container, SectionTitle, Card } from "../ui";

export default function Highlights() {
  const [ref, inView] = useInView();

  return (
    <Section
      id="highlights"
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #142240 100%)",
      }}
    >
      <Container>
        <SectionTitle
          tag="Infrastructure"
          title="World-Class Facilities"
          subtitle="Designed to inspire learning and nurture every dimension of student growth."
          light
        />

        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {HIGHLIGHTS.map((item, i) => (
            <HighlightCard key={i} item={item} index={i} inView={inView} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function HighlightCard({ item, index, inView }) {
  const Icon = item.icon;

  return (
    <Card
      dark
      style={{
        padding: "32px 28px",
        backdropFilter: "blur(8px)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${index * 0.1}s`,
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <Icon size={38} color="#c9a84c" strokeWidth={1.6} />
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 20,
          fontWeight: 700,
          color: "#c9a84c",
          marginBottom: 8,
        }}
      >
        {item.title}
      </h3>

      <p
        style={{
          color: "rgba(255,255,255,0.62)",
          fontSize: 14,
          lineHeight: 1.75,
          fontFamily: "var(--font-body)",
        }}
      >
        {item.desc}
      </p>
    </Card>

  );
}
