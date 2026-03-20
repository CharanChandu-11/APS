import { useState } from "react";
import { useInView } from "../../hooks/useInView";
import { useSchoolInfo } from "../../data/constants";
import { Section, Container, SectionTitle } from "../ui";
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Youtube, Instagram, Send } from "lucide-react";

export default function ContactSection() {
  const [ref, inView] = useInView();
  // 1. Hook is safely called INSIDE the component
  const { SCHOOL_INFO } = useSchoolInfo();

  return (
    <Section id="contact" style={{ background: "#fff" }}>
      <Container>
        <SectionTitle
          tag="Contact Us"
          title="Get in Touch"
          subtitle="We'd love to hear from you. Reach out for admissions, queries, or general information."
        />

        <div className="contact-grid" ref={ref}>
          {/* ── Left: Info card ── */}
          <div style={slideIn(inView, 0)}>
            {/* Pass the data to InfoCard */}
            <InfoCard schoolInfo={SCHOOL_INFO} />
          </div>

          {/* ── Right: Map + Form ── */}
          <div style={slideIn(inView, 0.18)}>
            {/* Google Map */}
            <iframe
              src={SCHOOL_INFO.mapSrc}
              width="100%"
              height="360"
              style={{
                border: "none",
                borderRadius: 16,
                boxShadow: "var(--shadow-md)",
                marginBottom: 24,
                display: "block",
              }}
              allowFullScreen
              loading="lazy"
              title="School Location Map"
            />

            {/* Message Form */}
            <MessageForm />
          </div>
        </div>
      </Container>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.45fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function InfoCard({ schoolInfo }) {
  // 2. Arrays that rely on schoolInfo are safely placed inside the component
  const CONTACT_ITEMS = [
    { icon: <MapPin size={24} />, label: "Address",      value: schoolInfo.address },
    { icon: <Phone size={24} />,  label: "Phone",        value: schoolInfo.phone },
    { icon: <Mail size={24} />,   label: "Email",        value: schoolInfo.email },
    { icon: <Clock size={24} />,  label: "Office Hours", value: schoolInfo.hours },
  ];

  const SOCIAL_ICONS = [
    <Facebook size={16} />,
    <Twitter size={16} />,
    <Youtube size={16} />,
    <Instagram size={16} />
  ];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0a1628, #1e3260)",
        borderRadius: 20,
        padding: 36,
        color: "#fff",
        height: "100%",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 22,
          marginBottom: 32,
          color: "#fff",
        }}
      >
        Contact Information
      </h3>

      {CONTACT_ITEMS.map(({ icon, label, value }) => (
        <div
          key={label}
          style={{
            display: "flex",
            gap: 16,
            marginBottom: 24,
            alignItems: "flex-start",
          }}
        >
          <span style={{ minWidth: 28, display: "flex", alignItems: "center", justifyContent: "center", color: "#c9a84c" }}>
            {icon}
          </span>
          <div>
            <div
              style={{
                color: "#c9a84c",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 2.5,
                textTransform: "uppercase",
                fontFamily: "var(--font-body)",
                marginBottom: 3,
              }}
            >
              {label}
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.82)",
                fontSize: 14,
                lineHeight: 1.55,
                fontFamily: "var(--font-body)",
              }}
            >
              {value}
            </div>
          </div>
        </div>
      ))}

      {/* Social */}
      <div
        style={{
          marginTop: 32,
          paddingTop: 28,
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 11,
            marginBottom: 14,
            fontFamily: "var(--font-body)",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Follow Us
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {SOCIAL_ICONS.map((ic, i) => (
            <SocialIcon key={i} icon={ic} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialIcon({ icon }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 38,
        height: 38,
        borderRadius: "50%",
        background: hovered ? "#c9a84c" : "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.14)",
        color: hovered ? "#0a1628" : "#c9a84c",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.22s ease",
      }}
    >
      {icon}
    </button>
  );
}

function MessageForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will get back to you soon.");
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div
      style={{
        background: "#f8faff",
        borderRadius: 16,
        padding: 28,
        border: "1px solid var(--border)",
      }}
    >
      <h4
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 18,
          color: "#0a1628",
          marginBottom: 20,
        }}
      >
        Send a Message
      </h4>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <FormInput name="name" placeholder="Your Name" value={form.name} onChange={handleChange} />
        <FormInput name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
      </div>

      <FormInput
        name="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        style={{ marginBottom: 12 }}
        full
      />

      <textarea
        name="message"
        placeholder="Your message..."
        rows={4}
        value={form.message}
        onChange={handleChange}
        style={{
          ...inputBase,
          width: "100%",
          resize: "vertical",
          marginBottom: 14,
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          width: "100%",
          background: "#0a1628",
          color: "#fff",
          border: "none",
          borderRadius: 10,
          padding: "14px",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "var(--font-body)",
          transition: "background 0.2s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#1e3260")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#0a1628")}
      >
        Send Message <Send size={16} />
      </button>
    </div>
  );
}

function FormInput({ name, placeholder, value, onChange, full, style: extra = {} }) {
  return (
    <input
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        ...inputBase,
        width: full ? "100%" : undefined,
        marginBottom: full ? 0 : undefined,
        ...extra,
      }}
    />
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────

const slideIn = (inView, delay) => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translateX(0)" : "translateX(-30px)",
  transition: `all 0.7s ease ${delay}s`,
});

const inputBase = {
  padding: "12px 16px",
  borderRadius: 10,
  border: "1px solid var(--border)",
  fontSize: 14,
  fontFamily: "var(--font-body)",
  outline: "none",
  background: "#fff",
  display: "block",
  boxSizing: "border-box",
  width: "100%",
};