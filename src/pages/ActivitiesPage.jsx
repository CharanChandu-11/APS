import { useState } from "react";
import PageHero from "../components/ui/PageHero";
import { Section, Container } from "../components/ui";
import { useInView } from "../hooks/useInView";
import { useActivities } from "../data/constants";

export default function ActivitiesPage() {
  const [ref1, inView1] = useInView();
  // Call the hook to get live data from the API
  const { ACTIVITIES, loading } = useActivities();

  return (
    <main style={{ background: "#f8faff", minHeight: "100vh" }}>
      <PageHero
        title="Activities & Events"
        subtitle="Beyond the classroom — where talent meets opportunity and students discover their true potential."
        breadcrumb={[{ label: "Activities" }]}
      />

      {/* ── Recent Events ── */}
      <Section style={{ background: "#fff", paddingBottom: "100px" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={tagPill}>Events</div>
            <h2 style={h2}>Recent School Events</h2>
          </div>
          
          <div ref={ref1} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
            {loading ? (
               <div style={{ textAlign: "center", padding: "40px", color: "#94a3b8", fontFamily: "var(--font-body)", gridColumn: "1 / -1" }}>
                 Loading events...
               </div>
            ) : ACTIVITIES.length > 0 ? (
              ACTIVITIES.map((item, i) => (
                <ActivityCard key={item.id || i} item={item} index={i} inView={inView1} />
              ))
            ) : (
               <div style={{ textAlign: "center", padding: "40px", color: "#94a3b8", fontFamily: "var(--font-body)", gridColumn: "1 / -1" }}>
                 No activities found at this time.
               </div>
            )}
          </div>
        </Container>
      </Section>
    </main>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function ActivityCard({ item, index, inView }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCardHover = (e, enter) => {
    e.currentTarget.style.transform = enter ? "translateY(-6px)" : "translateY(0)";
    e.currentTarget.style.boxShadow = enter ? "0 20px 50px rgba(0,0,0,0.15)" : "0 4px 20px rgba(0,0,0,0.08)";
    
    // Zoom image inside the card
    const img = e.currentTarget.querySelector("img");
    if (img) {
      img.style.transform = enter ? "scale(1.06)" : "scale(1)";
    }
  };

  return (
    <div
      onClick={() => setIsExpanded(!isExpanded)}
      onMouseEnter={(e) => handleCardHover(e, true)}
      onMouseLeave={(e) => handleCardHover(e, false)}
      style={{
        borderRadius: 16, overflow: "hidden", background: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)", cursor: "pointer", display: "flex", flexDirection: "column",
        opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s, box-shadow 0.25s`,
      }}
    >
      {/* Image Header */}
      <div style={{ position: "relative", height: 220, overflow: "hidden", flexShrink: 0 }}>
        <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} />
        <div style={{ position: "absolute", top: 14, left: 14, background: item.color, color: "#fff", fontSize: 11, padding: "4px 13px", borderRadius: 100, fontWeight: 600, fontFamily: "var(--font-body)", letterSpacing: 0.5 }}>{item.category}</div>
      </div>

      {/* Card Content */}
      <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "var(--font-body)", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>
          {item.date || "Upcoming"}
        </div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 8, lineHeight: 1.3 }}>{item.title}</h3>
        
        {/* Animated Expandable Section */}
        <div style={{ 
          display: "grid", 
          gridTemplateRows: isExpanded ? "1fr" : "0fr",
          transition: "grid-template-rows 0.3s ease",
        }}>
          <div style={{ overflow: "hidden" }}>
            <p style={{ color: "#475569", fontSize: 14, fontFamily: "var(--font-body)", lineHeight: 1.6, paddingTop: 4, paddingBottom: 16 }}>
              {item.description || item.excerpt || "More details about this event will be available soon."}
            </p>
          </div>
        </div>

        {/* Read More Toggle */}
        <p style={{ color: "#1e40af", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-body)", marginTop: "auto", paddingTop: isExpanded ? 0 : 12, transition: "padding 0.3s ease" }}>
          {isExpanded ? "Show less ↑" : "Read more about this event ↓"}
        </p>
      </div>
    </div>
  );
}

const tagPill = { display: "inline-block", background: "rgba(10,22,60,0.07)", color: "#0f172a", borderRadius: 9999, padding: "5px 16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 18, fontFamily: "var(--font-body)", fontWeight: 600 };
const h2 = { fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, color: "#0f172a", lineHeight: 1.2, marginBottom: 12 };