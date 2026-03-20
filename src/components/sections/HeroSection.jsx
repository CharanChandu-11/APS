import { useState, useEffect } from "react";
import { Button } from "../ui";

const HERO_VIDEO =
  "Hero_Video.mp4";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 600,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Background Video ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      {/* ── Gradient Overlay ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(10,22,60,0.88) 0%, rgba(10,22,60,0.60) 50%, rgba(10,22,60,0.82) 100%)",
          zIndex: 1,
        }}
      />

      {/* ── Bottom Diagonal Cutout ── */}
      <div
        style={{
          position: "absolute",
          bottom: -1,
          left: 0,
          right: 0,
          height: 80,
          background: "#fff",
          clipPath: "polygon(0 100%, 100% 100%, 100% 0)",
          zIndex: 2,
        }}
      />

      {/* ── Content ── */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        {/* Badge */}
        <div style={badgeStyle(loaded)}>
          Kurukshetra &nbsp;·&nbsp; Haryana &nbsp;·&nbsp; Est. 1981
        </div>

        {/* Title */}
        <h1 style={titleStyle(loaded)}>
          Aggarsain
          <br />
          <span style={{ color: "#c9a84c" }}>Public School</span>
        </h1>

        {/* Tagline */}
        <p style={taglineStyle(loaded)}>"Nurturing Excellence Since 1981"</p>

        {/* CTA Buttons */}
        <div style={ctaWrap(loaded)}>
          <Button variant="primary" onClick={() => scrollTo("academics")}>
            Explore Academics
          </Button>
          <Button variant="outlineLight" onClick={() => scrollTo("admissions")}>
            Admissions Open
          </Button>
        </div>

        {/* Scroll indicator */}
      </div>
    </section>
  );
}

// ─

// ─── STYLES ───────────────────────────────────────────────────────────────────

const fadeIn = (loaded, delay) => ({
  opacity: loaded ? 1 : 0,
  transform: loaded ? "translateY(0)" : "translateY(24px)",
  transition: `all 0.85s ease ${delay}s`,
});

const badgeStyle = (loaded) => ({
  display: "inline-block",
  background: "rgba(201,168,76,0.15)",
  border: "1px solid rgba(201,168,76,0.4)",
  borderRadius: 9999,
  padding: "6px 20px",
  marginBottom: 24,
  color: "#c9a84c",
  fontSize: 12,
  letterSpacing: 2.5,
  textTransform: "uppercase",
  fontFamily: "var(--font-body)",
  ...fadeIn(loaded, 0.2),
});

const titleStyle = (loaded) => ({
  fontFamily: "var(--font-display)",
  fontSize: "clamp(2.5rem, 6.5vw, 5.2rem)",
  fontWeight: 900,
  color: "#fff",
  lineHeight: 1.1,
  marginBottom: 18,
  textShadow: "0 4px 32px rgba(0,0,0,0.45)",
  ...fadeIn(loaded, 0.4),
});

const taglineStyle = (loaded) => ({
  fontFamily: "var(--font-italic)",
  fontSize: "clamp(1.1rem, 2.5vw, 1.65rem)",
  color: "rgba(255,255,255,0.82)",
  marginBottom: 44,
  fontStyle: "italic",
  ...fadeIn(loaded, 0.6),
});

const ctaWrap = (loaded) => ({
  display: "flex",
  gap: 16,
  justifyContent: "center",
  flexWrap: "wrap",
  ...fadeIn(loaded, 0.8),
});
