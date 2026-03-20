import { useInView } from "../../hooks/useInView";
import { ACHIEVEMENTS } from "../../data/constants";
import { Section, Container, SectionTitle, Card } from "../ui";

export default function Achievements() {
  const [ref, inView] = useInView();

  return (
    <Section id="achievements" style={{ background: "#fff" }}>
      <Container>
        <SectionTitle
          tag="Pride"
          title="Our Achievements"
          subtitle="Celebrating the milestones that define our journey toward excellence."
        />

        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {ACHIEVEMENTS.map((item, i) => (
            <AchievementCard key={i} item={item} index={i} inView={inView} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function AchievementCard({ item, index, inView }) {
  const Icon = item.icon;

  return (
    <Card
      style={{
        padding: "30px 26px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${index * 0.1}s`,
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <Icon size={38} strokeWidth={1.5} color="#0a1628" />
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 19,
          fontWeight: 700,
          color: "#0a1628",
          marginBottom: 8,
        }}
      >
        {item.title}
      </h3>

      <p
        style={{
          color: "#64748b",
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
