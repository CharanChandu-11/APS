import PageHero from "../components/ui/PageHero";
import { Section, Container, Card } from "../components/ui";
import { useInView } from "../hooks/useInView";

import {
  Target,
  Handshake,
  Sprout,
  Globe,
  Lightbulb,
  Trophy
} from "lucide-react";

const MILESTONES = [
  { year: "1981", event: "School founded by 21 philanthropists under Maharaja Aggarsain Public School Society (Regd.)" },
  { year: "1987", event: "Moved to its own 7-acre campus in the heart of Kurukshetra city" },
  { year: "1995", event: "Received full CBSE affiliation and expanded to Senior Secondary level" },
  { year: "2005", event: "Inaugurated the 2000-seat auditorium and modernised science laboratories" },
  { year: "2015", event: "Launched smart classrooms and digital learning infrastructure across all 105 rooms" },
  { year: "2024", event: "Recognised as a Green & Clean School by Haryana Government" },
];

const VALUES = [
  { icon: Target, title: "Excellence", desc: "We set high academic and personal standards for every student." },
  { icon: Handshake, title: "Integrity", desc: "Honesty and ethical conduct form the foundation of our community." },
  { icon: Sprout, title: "Growth", desc: "Continuous learning and self-improvement are celebrated at every stage." },
  { icon: Globe, title: "Inclusivity", desc: "Every child deserves quality education regardless of background." },
  { icon: Lightbulb, title: "Innovation", desc: "We foster curiosity, creativity, and a spirit of inquiry." },
  { icon: Trophy, title: "Leadership", desc: "We nurture confident, responsible leaders of tomorrow." },
];

export default function AboutPage() {
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();
  const [ref3, inView3] = useInView();

  return (
    <main style={{ background: "#f8faff" }}>
      <PageHero
        title="About Our School"
        subtitle="Over four decades of nurturing excellence, values, and holistic development."
        breadcrumb={[{ label: "About" }]}
      />

      {/* History */}
      <Section style={{ background: "#fff" }}>
        <Container>
          <div className="about-split" ref={ref1}>
            <div
              style={{
                opacity: inView1 ? 1 : 0,
                transform: inView1 ? "translateX(0)" : "translateX(-30px)",
                transition: "all 0.8s ease",
              }}
            >
              <div style={tagPill}>Our History</div>

              <h2 style={h2}>
                A Vision That <br />
                <span style={{ color: "#c9a84c" }}>Changed Lives</span>
              </h2>

              <p style={bodyP}>
                Aggarsain Public School, Kurukshetra, was established in April
                1981 under the aegis of the Maharaja Aggarsain Public School
                Society (Regd.). Founded by 21 philanthropists from Kurukshetra,
                the school was created with a vision to provide quality
                education to the children of this holy city.
              </p>

              <p style={bodyP}>
                In 1987, the institution moved to its own building situated on a
                7-acre campus in the heart of the city. Today the school
                features a multi-storeyed campus with 105 well-furnished
                air-conditioned classrooms, an auditorium with seating capacity
                of around 2000, a well-equipped library, audio-visual rooms,
                modern laboratories, and extensive playgrounds.
              </p>

              <p style={bodyP}>
                The school is affiliated with the Central Board of Secondary
                Education (CBSE), New Delhi, and has consistently produced
                outstanding academic and co-curricular results over four
                decades.
              </p>
            </div>

            <div
              style={{
                opacity: inView1 ? 1 : 0,
                transform: inView1 ? "translateX(0)" : "translateX(30px)",
                transition: "all 0.8s ease 0.15s",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
                alt="School building"
                style={{
                  width: "100%",
                  borderRadius: 16,
                  objectFit: "cover",
                  height: 420,
                  boxShadow: "0 20px 60px rgba(10,22,60,0.18)",
                }}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section style={{ background: "#f8faff" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={tagPill}>Journey</div>
            <h2 style={h2}>Key Milestones</h2>
          </div>

          <div ref={ref2} style={{ maxWidth: 760, margin: "0 auto" }}>
            {MILESTONES.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 24,
                  marginBottom: 32,
                  alignItems: "flex-start",
                  opacity: inView2 ? 1 : 0,
                  transform: inView2 ? "translateY(0)" : "translateY(20px)",
                  transition: `all 0.5s ease ${i * 0.1}s`,
                }}
              >
                <div
                  style={{
                    minWidth: 68,
                    background: "linear-gradient(135deg,#c9a84c,#e2c27a)",
                    borderRadius: 10,
                    padding: "8px 0",
                    textAlign: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: 15,
                    color: "#0a1628",
                    flexShrink: 0,
                  }}
                >
                  {m.year}
                </div>

                <div
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: "14px 20px",
                    flex: 1,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    fontFamily: "var(--font-body)",
                    fontSize: 15,
                    color: "#334155",
                    lineHeight: 1.65,
                  }}
                >
                  {m.event}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section style={{ background: "linear-gradient(135deg,#0a1628,#142240)" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div
              style={{
                ...tagPill,
                background: "rgba(201,168,76,0.2)",
                color: "#c9a84c",
              }}
            >
              Core Values
            </div>

            <h2 style={{ ...h2, color: "#fff" }}>What We Stand For</h2>
          </div>

          <div
            ref={ref3}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: 22,
            }}
          >
            {VALUES.map((v, i) => {
              const Icon = v.icon;

              return (
                <Card
                  key={i}
                  dark
                  style={{
                    padding: "28px 24px",
                    opacity: inView3 ? 1 : 0,
                    transform: inView3
                      ? "translateY(0)"
                      : "translateY(24px)",
                    transition: `all 0.6s ease ${i * 0.09}s`,
                  }}
                >
                  <div style={{ marginBottom: 14 }}>
                    <Icon size={34} color="#c9a84c" />
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#c9a84c",
                      marginBottom: 8,
                    }}
                  >
                    {v.title}
                  </h3>

                  <p
                    style={{
                      color: "rgba(255,255,255,0.62)",
                      fontSize: 14,
                      lineHeight: 1.75,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {v.desc}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      <style>{splitCSS}</style>
    </main>
  );
}

const tagPill = {
  display: "inline-block",
  background: "rgba(10,22,60,0.07)",
  color: "#0a1628",
  borderRadius: 9999,
  padding: "5px 16px",
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  marginBottom: 18,
  fontFamily: "var(--font-body)",
  fontWeight: 600,
};

const h2 = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(1.8rem,3.5vw,2.6rem)",
  fontWeight: 800,
  color: "#0a1628",
  lineHeight: 1.2,
  marginBottom: 22,
};

const bodyP = {
  color: "#475569",
  lineHeight: 1.85,
  marginBottom: 16,
  fontFamily: "var(--font-body)",
  fontSize: 15,
};

const splitCSS = `
.about-split {
display:grid;
grid-template-columns:1fr 1fr;
gap:60px;
align-items:center;
}

@media(max-width:768px){
.about-split{
grid-template-columns:1fr!important;
gap:32px!important
}
}
`;