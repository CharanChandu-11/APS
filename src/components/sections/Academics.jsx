import PageHero from "../components/ui/PageHero";
import { Section, Container, Card } from "../components/ui";
import { useInView } from "../hooks/useInView";

const STREAMS = [
  {
    level: "Primary School", classes: "Nursery – V", color: "#0d9488",
    icon: "🎒", desc: "A nurturing environment focused on foundational literacy, numeracy, and joyful discovery through activity-based learning.",
    subjects: ["English", "Hindi", "Mathematics", "EVS", "Art & Craft", "Music & Dance"],
  },
  {
    level: "Middle School", classes: "VI – VIII", color: "#2563eb",
    icon: "📖", desc: "Building analytical thinking, scientific curiosity and strong language skills through structured yet engaging curriculum.",
    subjects: ["English", "Hindi", "Mathematics", "Science", "Social Science", "Computer Science"],
  },
  {
    level: "Secondary School", classes: "IX – X", color: "#7c3aed",
    icon: "🔬", desc: "CBSE curriculum preparing students for Board examinations with focus on conceptual clarity and exam readiness.",
    subjects: ["English", "Mathematics", "Science", "Social Science", "Hindi / Sanskrit", "IT"],
  },
  {
    level: "Science Stream", classes: "XI – XII", color: "#dc2626",
    icon: "⚗️", desc: "Rigorous preparation for engineering and medical entrances alongside CBSE Board exams.",
    subjects: ["Physics", "Chemistry", "Mathematics / Biology", "English", "Computer Science / PE"],
  },
  {
    level: "Commerce Stream", classes: "XI – XII", color: "#d97706",
    icon: "📊", desc: "Strong foundation in business, economics, and finance for future entrepreneurs and professionals.",
    subjects: ["Accountancy", "Business Studies", "Economics", "English", "Mathematics / Informatics"],
  },
];

const FACILITIES = [
  { icon: "🔭", title: "Physics Lab",       desc: "Fully equipped with modern apparatus and digital measurement tools." },
  { icon: "⚗️", title: "Chemistry Lab",     desc: "Safe, well-ventilated laboratory with latest reagents and equipment." },
  { icon: "🧬", title: "Biology Lab",       desc: "Specimens, microscopes, and digital displays for immersive learning." },
  { icon: "💻", title: "Computer Labs",     desc: "High-speed internet, latest hardware, and coding-ready software." },
  { icon: "📚", title: "Central Library",   desc: "Thousands of books, journals, e-resources, and silent reading zones." },
  { icon: "🎬", title: "AV Rooms",          desc: "Multimedia-enabled classrooms for visual and interactive lessons." },
];

export default function AcademicsPage() {
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();

  return (
    <main style={{ background: "#f8faff" }}>
      <PageHero
        title="Academics"
        subtitle="A comprehensive CBSE curriculum designed to inspire curiosity, build character, and achieve excellence."
        breadcrumb={[{ label: "Academics" }]}
      />

      {/* ── Streams ── */}
      <Section style={{ background: "#fff" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={tagPill}>Curriculum</div>
            <h2 style={h2}>Classes & Streams</h2>
          </div>
          <div ref={ref1} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {STREAMS.map((s, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "220px 1fr", gap: 0,
                border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden",
                boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
                opacity: inView1 ? 1 : 0, transform: inView1 ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.55s ease ${i * 0.1}s`,
              }}>
                {/* Left accent */}
                <div style={{ background: s.color, padding: "28px 24px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
                  <div style={{ fontSize: 40, marginBottom: 10 }}>{s.icon}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "#fff", lineHeight: 1.2, marginBottom: 6 }}>{s.level}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-body)", fontWeight: 600, background: "rgba(255,255,255,0.15)", borderRadius: 100, padding: "3px 10px" }}>{s.classes}</div>
                </div>
                {/* Right content */}
                <div style={{ padding: "24px 28px", background: "#fff" }}>
                  <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.75, fontFamily: "var(--font-body)", marginBottom: 16 }}>{s.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.subjects.map((sub) => (
                      <span key={sub} style={{ background: `${s.color}12`, color: s.color, fontSize: 11, padding: "4px 12px", borderRadius: 100, fontWeight: 600, fontFamily: "var(--font-body)" }}>{sub}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
        <style>{`@media(max-width:600px){.stream-card{grid-template-columns:1fr!important}}`}</style>
      </Section>

      {/* ── Facilities ── */}
      <Section style={{ background: "linear-gradient(135deg,#0a1628,#142240)" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ ...tagPill, background: "rgba(201,168,76,0.18)", color: "#c9a84c" }}>Labs & Infrastructure</div>
            <h2 style={{ ...h2, color: "#fff" }}>Academic Facilities</h2>
          </div>
          <div ref={ref2} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 22 }}>
            {FACILITIES.map((f, i) => (
              <Card key={i} dark style={{
                padding: "28px 24px",
                opacity: inView2 ? 1 : 0, transform: inView2 ? "translateY(0)" : "translateY(24px)",
                transition: `all 0.55s ease ${i * 0.09}s`,
              }}>
                <div style={{ fontSize: 34, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#c9a84c", marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.62)", fontSize: 14, lineHeight: 1.75, fontFamily: "var(--font-body)" }}>{f.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}

const tagPill = { display: "inline-block", background: "rgba(10,22,60,0.07)", color: "#0a1628", borderRadius: 9999, padding: "5px 16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 18, fontFamily: "var(--font-body)", fontWeight: 600 };
const h2 = { fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, color: "#0a1628", lineHeight: 1.2, marginBottom: 12 };
