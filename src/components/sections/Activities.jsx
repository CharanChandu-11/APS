import { useInView } from "../../hooks/useInView";
import { useActivities } from "../../data/constants";
import { Section, Container, SectionTitle } from "../ui";

export default function Activities() {
  const [ref, inView] = useInView();
  // 1. Call the hook to get live data
  const { ACTIVITIES, loading } = useActivities();

  return (
    <Section id="activities" style={{ background: "#f8faff" }}>
      <Container>
        <SectionTitle
          tag="Events"
          title="Recent Activities"
          subtitle="A vibrant snapshot of life at Aggarsain Public School."
        />

        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {/* 2. Handle loading, empty states, and data mapping */}
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#94a3b8", fontFamily: "var(--font-body)", gridColumn: "1 / -1" }}>
              Loading recent activities...
            </div>
          ) : ACTIVITIES.length > 0 ? (
            ACTIVITIES.map((item, i) => (
              <ActivityCard key={item.id || i} item={item} index={i} inView={inView} />
            ))
          ) : (
            <div style={{ textAlign: "center", padding: "40px", color: "#94a3b8", fontFamily: "var(--font-body)", gridColumn: "1 / -1" }}>
              No activities found at this time.
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function ActivityCard({ item, index, inView }) {
  const handleHover = (e, enter) => {
    e.currentTarget.style.transform = enter ? "translateY(-6px)" : "translateY(0)";
    e.currentTarget.style.boxShadow = enter
      ? "0 20px 50px rgba(0,0,0,0.16)"
      : "0 4px 20px rgba(0,0,0,0.08)";
  };

  const handleImgHover = (e, enter) => {
    // Only target the image inside the card
    const img = e.currentTarget.querySelector("img");
    if (img) {
      img.style.transform = enter ? "scale(1.06)" : "scale(1)";
    }
  };

  return (
    <div
      onMouseEnter={(e) => {
        handleHover(e, true);
        handleImgHover(e, true);
      }}
      onMouseLeave={(e) => {
        handleHover(e, false);
        handleImgHover(e, false);
      }}
      style={{
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        cursor: "pointer",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s, box-shadow 0.25s ease`,
        background: "#fff",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
        <img
          src={item.img}
          alt={item.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s ease",
          }}
        />
        {/* Category badge */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            background: item.color,
            color: "#fff",
            fontSize: 11,
            padding: "4px 13px",
            borderRadius: 9999,
            fontWeight: 600,
            fontFamily: "var(--font-body)",
            letterSpacing: 0.5,
          }}
        >
          {item.category}
        </div>
      </div>

      {/* Text */}
      <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Added the date dynamically since the API provides it! */}
        <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "var(--font-body)", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>
          {item.date || "Upcoming"}
        </div>
        
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 700,
            color: "#0f172a",
            marginBottom: 8,
            lineHeight: 1.3
          }}
        >
          {item.title}
        </h3>
        
        <p
          style={{
            color: "#64748b",
            fontSize: 13,
            fontFamily: "var(--font-body)",
            lineHeight: 1.6,
            marginTop: "auto", // Pushes the text to the bottom if titles are different heights
            paddingTop: 12
          }}
        >
          Read more about this event →
        </p>
      </div>
    </div>
  );
}