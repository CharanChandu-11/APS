import { Link } from "react-router-dom";

/**
 * PageHero — top banner for every inner page.
 * Shows a full-width dark navy banner with title, subtitle, and breadcrumb.
 */
export default function PageHero({ title, subtitle, breadcrumb = [] }) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #1e3260 60%, #0a1628 100%)",
        padding: "140px 24px 70px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div style={decorCircle(220, -80, -80, "#c9a84c", 0.06)} />
      <div style={decorCircle(300, "auto", -100, "#c9a84c", 0.04, { right: -100 })} />

      {/* Breadcrumb */}
      <div style={{ marginBottom: 16, position: "relative", zIndex: 1 }}>
        <Link to="/" style={breadcrumbLink}>Home</Link>
        {breadcrumb.map((crumb, i) => (
          <span key={i}>
            <span style={{ color: "rgba(255,255,255,0.3)", margin: "0 8px" }}>›</span>
            {crumb.to ? (
              <Link to={crumb.to} style={breadcrumbLink}>{crumb.label}</Link>
            ) : (
              <span style={{ color: "#c9a84c", fontSize: 13, fontFamily: "var(--font-body)" }}>
                {crumb.label}
              </span>
            )}
          </span>
        ))}
      </div>

      {/* Title */}
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 5vw, 3.6rem)",
          fontWeight: 900,
          color: "#fff",
          lineHeight: 1.15,
          marginBottom: 14,
          position: "relative",
          zIndex: 1,
        }}
      >
        {title}
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p
          style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "clamp(14px, 2vw, 17px)",
            maxWidth: 580,
            margin: "0 auto",
            fontFamily: "var(--font-body)",
            lineHeight: 1.75,
            position: "relative",
            zIndex: 1,
          }}
        >
          {subtitle}
        </p>
      )}

      {/* Gold underline accent */}
      <div
        style={{
          width: 60, height: 4,
          background: "linear-gradient(90deg, #c9a84c, #e2c27a)",
          borderRadius: 2,
          margin: "20px auto 0",
          position: "relative",
          zIndex: 1,
        }}
      />

      {/* Bottom diagonal cut */}
      <div
        style={{
          position: "absolute", bottom: -1, left: 0, right: 0,
          height: 50, background: "#f8faff",
          clipPath: "polygon(0 100%, 100% 100%, 100% 0)",
        }}
      />
    </section>
  );
}

const decorCircle = (size, top, left, color, opacity, extra = {}) => ({
  position: "absolute",
  width: size, height: size,
  borderRadius: "50%",
  border: `2px solid ${color}`,
  opacity,
  top, left,
  ...extra,
});

const breadcrumbLink = {
  color: "rgba(255,255,255,0.55)",
  fontSize: 13,
  fontFamily: "var(--font-body)",
  textDecoration: "none",
  transition: "color 0.2s",
};
