import PageHero from "../components/ui/PageHero";
import { Section, Container } from "../components/ui";
import { useInView } from "../hooks/useInView";

const FACULTY = [
  { name: "Monika Tammineni",    role: "Principal",              dept: "Administration", exp: "28 yrs", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { name: "Shreyas",     role: "Vice Principal",         dept: "Administration", exp: "22 yrs", img: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&q=80" },
  { name: "Mrs. Priya Malhotra",  role: "Head of Science",        dept: "Science",        exp: "18 yrs", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
  { name: "Mr. Anil Verma",       role: "Head of Mathematics",    dept: "Mathematics",    exp: "20 yrs", img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80" },
  { name: "Mrs. Kavita Singh",    role: "Head of Languages",      dept: "Languages",      exp: "16 yrs", img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&q=80" },
  { name: "Mr. Deepak Sharma",    role: "Head of Commerce",       dept: "Commerce",       exp: "14 yrs", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Ms. Ritu Arora",       role: "Head of Computer Sc.",   dept: "Technology",     exp: "12 yrs", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80" },
  { name: "Mr. Vikram Bhatt",     role: "Sports Director",        dept: "Sports",         exp: "15 yrs", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
];

const DEPT_COLORS = {
  Administration: "#0a1628", Science: "#0d9488", Mathematics: "#2563eb",
  Languages: "#7c3aed", Commerce: "#d97706", Technology: "#dc2626", Sports: "#059669",
};

export default function FacultyPage() {
  const [ref, inView] = useInView();

  return (
    <main style={{ background: "#f8faff" }}>
      <PageHero
        title="Our Faculty"
        subtitle="Experienced, passionate educators dedicated to bringing out the best in every student."
        breadcrumb={[{ label: "Faculty" }]}
      />

      <Section style={{ background: "#fff" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={tagPill}>Meet The Team</div>
            <h2 style={h2}>Faculty & Staff</h2>
            <p style={{ color: "#64748b", fontSize: 15, fontFamily: "var(--font-body)", maxWidth: 520, margin: "0 auto" }}>
              Our dedicated team of over 120 trained educators brings expertise, empathy, and enthusiasm to every classroom.
            </p>
          </div>

          <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
            {FACULTY.map((f, i) => (
              <div key={i}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 44px rgba(10,22,60,0.14)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.07)"; }}
                style={{
                  background: "#fff", borderRadius: 16, overflow: "hidden",
                  border: "1px solid #e2e8f0", boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                  cursor: "default", transition: "all 0.25s ease",
                  opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)",
                  transitionDelay: `${i * 0.08}s`,
                }}
              >
                <div style={{ position: "relative", height: 200, overflow: "hidden", background: "#f1f5f9" }}>
                  <img src={f.img} alt={f.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", transition: "transform 0.4s" }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  />
                  <div style={{ position: "absolute", top: 12, right: 12, background: DEPT_COLORS[f.dept] || "#0a1628", color: "#fff", fontSize: 10, padding: "3px 10px", borderRadius: 100, fontWeight: 600, fontFamily: "var(--font-body)" }}>
                    {f.dept}
                  </div>
                </div>
                <div style={{ padding: "18px 20px" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "#0a1628", marginBottom: 4 }}>{f.name}</h3>
                  <div style={{ color: "#c9a84c", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-body)", marginBottom: 8 }}>{f.role}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", fontFamily: "var(--font-body)" }}>Experience: {f.exp}</div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}

const tagPill = { display: "inline-block", background: "rgba(10,22,60,0.07)", color: "#0a1628", borderRadius: 9999, padding: "5px 16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 18, fontFamily: "var(--font-body)", fontWeight: 600 };
const h2 = { fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, color: "#0a1628", lineHeight: 1.2, marginBottom: 12 };
