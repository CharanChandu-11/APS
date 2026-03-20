// src/components/ui/index.jsx

/** Tag pill shown above section titles */
export function Tag({ children, light = false, color }) {
  const bg = color
    ? `${color}18`
    : light
    ? "rgba(201,168,76,0.2)"
    : "rgba(10,22,60,0.07)";
  const textColor = color ? color : light ? "#c9a84c" : "#0a1628";

  return (
    <div
      style={{
        display: "inline-block",
        background: bg,
        color: textColor,
        borderRadius: 9999,
        padding: "5px 16px",
        fontSize: 11,
        letterSpacing: 3,
        textTransform: "uppercase",
        marginBottom: 16,
        fontFamily: "var(--font-body)",
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  );
}

/** Section heading + optional subtitle */
export function SectionTitle({ tag, title, subtitle, light = false, align = "center" }) {
  return (
    <div style={{ textAlign: align, marginBottom: 52 }}>
      {tag && <Tag light={light}>{tag}</Tag>}
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 800,
          color: light ? "#fff" : "var(--navy)",
          lineHeight: 1.2,
          marginBottom: subtitle ? 14 : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            color: light ? "rgba(255,255,255,0.65)" : "var(--slate)",
            fontSize: 16,
            maxWidth: 560,
            margin: align === "center" ? "0 auto" : undefined,
            fontFamily: "var(--font-body)",
            lineHeight: 1.75,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Max-width wrapper */
export function Container({ children, style = {} }) {
  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 24px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Padded section wrapper */
export function Section({ id, children, style = {} }) {
  return (
    <section id={id} style={{ padding: "80px 0", ...style }}>
      {children}
    </section>
  );
}

/** Reusable button */
export function Button({ children, variant = "primary", onClick, style = {}, ...rest }) {
  const base = {
    border: "none",
    borderRadius: 9999,
    padding: "13px 30px",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "var(--font-body)",
    letterSpacing: 0.3,
    transition: "all 0.22s ease",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    ...style,
  };

  const variants = {
    primary: {
      background: "linear-gradient(135deg, #c9a84c, #e2c27a)",
      color: "#0a1628",
      boxShadow: "0 8px 28px rgba(201,168,76,0.35)",
    },
    dark: {
      background: "#0a1628",
      color: "#fff",
    },
    outline: {
      background: "transparent",
      color: "#0a1628",
      border: "2px solid #0a1628",
    },
    outlineLight: {
      background: "transparent",
      color: "#fff",
      border: "2px solid rgba(255,255,255,0.6)",
    },
  };

  const handleHover = (e, enter) => {
    if (variant === "primary") {
      e.currentTarget.style.transform = enter ? "translateY(-2px)" : "translateY(0)";
      e.currentTarget.style.boxShadow = enter
        ? "0 12px 40px rgba(201,168,76,0.55)"
        : "0 8px 28px rgba(201,168,76,0.35)";
    } else if (variant === "dark") {
      e.currentTarget.style.background = enter ? "#1e3260" : "#0a1628";
    } else if (variant === "outline") {
      e.currentTarget.style.background = enter ? "rgba(10,22,60,0.06)" : "transparent";
    } else if (variant === "outlineLight") {
      e.currentTarget.style.background = enter ? "rgba(255,255,255,0.1)" : "transparent";
      e.currentTarget.style.borderColor = enter ? "#fff" : "rgba(255,255,255,0.6)";
    }
  };

  return (
    <button
      style={{ ...base, ...variants[variant] }}
      onClick={onClick}
      onMouseEnter={(e) => handleHover(e, true)}
      onMouseLeave={(e) => handleHover(e, false)}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Hover-lift card */
export function Card({ children, style = {}, dark = false }) {
  const handleHover = (e, enter) => {
    e.currentTarget.style.transform = enter ? "translateY(-5px)" : "translateY(0)";
    e.currentTarget.style.boxShadow = enter
      ? dark
        ? "0 16px 50px rgba(0,0,0,0.3)"
        : "0 16px 50px rgba(10,22,60,0.14)"
      : dark
      ? "0 4px 16px rgba(0,0,0,0.15)"
      : "0 4px 16px rgba(0,0,0,0.05)";

    if (dark) {
      e.currentTarget.style.borderColor = enter
        ? "rgba(201,168,76,0.5)"
        : "rgba(201,168,76,0.2)";
    } else {
      e.currentTarget.style.borderColor = enter ? "#c9a84c" : "#e2e8f0";
    }
  };

  return (
    <div
      onMouseEnter={(e) => handleHover(e, true)}
      onMouseLeave={(e) => handleHover(e, false)}
      style={{
        borderRadius: 16,
        border: dark ? "1px solid rgba(201,168,76,0.2)" : "1px solid #e2e8f0",
        background: dark ? "rgba(255,255,255,0.05)" : "#fff",
        boxShadow: dark
          ? "0 4px 16px rgba(0,0,0,0.15)"
          : "0 4px 16px rgba(0,0,0,0.05)",
        transition: "all 0.25s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}