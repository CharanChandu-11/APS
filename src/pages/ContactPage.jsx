import { useState } from "react";
import PageHero from "../components/ui/PageHero";
import { Section, Container } from "../components/ui";
import { useInView } from "../hooks/useInView";
import { useSchoolInfo } from "../data/constants";
import { usePublicForms } from "../hooks/usePublicForms"; // NEW HOOK
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { CheckCircle, AlertTriangle } from "lucide-react";

const DEPARTMENTS = [
  { name: "Admissions Office",  phone: "+91-1744-220910", email: "admissions@aggarsainpublicschool.ac.in" },
  { name: "Principal's Office",   phone: "+91-1744-220911", email: "principal@aggarsainpublicschool.ac.in" },
  { name: "Accounts Department",  phone: "+91-1744-220912", email: "accounts@aggarsainpublicschool.ac.in" },
  { name: "Transport Department", phone: "+91-1744-220913", email: "transport@aggarsainpublicschool.ac.in" },
];

export default function ContactPage() {
  const [ref, inView] = useInView();
  const { SCHOOL_INFO } = useSchoolInfo();
  
  // Bring in our API form hook
  const { submitContact, loading, status } = usePublicForms();
  
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });

  const CONTACT_ITEMS = [
    { icon: <MapPin size={24} color="#c9a84c" />, label: "Address",      value: SCHOOL_INFO.address },
    { icon: <Phone size={24} color="#c9a84c" />,  label: "Phone",        value: SCHOOL_INFO.phone },
    { icon: <Mail size={24} color="#c9a84c" />,   label: "Email",        value: SCHOOL_INFO.email },
    { icon: <Clock size={24} color="#c9a84c" />,  label: "Office Hours", value: SCHOOL_INFO.hours },
  ];

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  
  const handleSubmit = async (e) => { 
    e.preventDefault(); 
    
    // Call the API
    const isSuccess = await submitContact(form);
    
    // Clear the form only if it successfully sent
    if (isSuccess) {
      setForm({ name: "", phone: "", email: "", subject: "", message: "" });
    }
  };

  return (
    <main style={{ background: "#f8faff" }}>
      <PageHero
        title="Contact Us"
        subtitle="We're here to help. Reach out to us for any query, admission, or general information."
        breadcrumb={[{ label: "Contact" }]}
      />

      {/* ── Info + Map ── */}
      <Section style={{ background: "#fff" }}>
        <Container>
          <div ref={ref} className="contact-split">
            {/* Info card */}
            <div style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-28px)", transition: "all 0.7s ease" }}>
              <div style={{ background: "linear-gradient(135deg,#0a1628,#1e3260)", borderRadius: 20, padding: 36, color: "#fff", marginBottom: 24 }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 28, color: "#fff" }}>School Office</h3>
                {CONTACT_ITEMS.map(({ icon, label, value }) => (
                  <div key={label} style={{ display: "flex", gap: 16, marginBottom: 22, alignItems: "flex-start" }}>
                    <span style={{ minWidth: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</span>
                    <div>
                      <div style={{ color: "#c9a84c", fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase", fontFamily: "var(--font-body)", marginBottom: 2 }}>{label}</div>
                      <div style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, lineHeight: 1.55, fontFamily: "var(--font-body)" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Department contacts */}
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#0a1628", marginBottom: 16 }}>Department Contacts</h4>
              {DEPARTMENTS.map((d) => (
                <div key={d.name} style={{ background: "#f8faff", borderRadius: 12, padding: "14px 18px", border: "1px solid #e2e8f0", marginBottom: 10 }}>
                  <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14, color: "#0a1628", marginBottom: 6 }}>{d.name}</div>
                  <div style={{ fontSize: 12, color: "#64748b", fontFamily: "var(--font-body)", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Phone size={14} color="#94a3b8" /> {d.phone}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Mail size={14} color="#94a3b8" /> {d.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map + Form */}
            <div style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(28px)", transition: "all 0.7s ease 0.15s" }}>
              <iframe
                src={SCHOOL_INFO.mapSrc}
                width="100%" height="340"
                style={{ border: "none", borderRadius: 16, boxShadow: "0 8px 30px rgba(0,0,0,0.1)", display: "block", marginBottom: 28 }}
                allowFullScreen loading="lazy" title="School Map"
              />

              {/* Message form */}
              <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #e2e8f0" }}>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#0a1628", marginBottom: 20 }}>Send a Message</h4>
                
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                    <input name="name"  placeholder="Your Name"    value={form.name}  onChange={handleChange} required style={inputStyle} />
                    <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required style={inputStyle} />
                  </div>
                  <input name="email"   placeholder="Email Address" value={form.email}   onChange={handleChange} required type="email" style={{ ...inputStyle, marginBottom: 12 }} />
                  <input name="subject" placeholder="Subject"       value={form.subject} onChange={handleChange} required style={{ ...inputStyle, marginBottom: 12 }} />
                  <textarea name="message" placeholder="Your message..." rows={4} value={form.message} onChange={handleChange} required
                    style={{ ...inputStyle, resize: "vertical", marginBottom: 14 }}
                  />
                  
                 <div style={{ 
  padding: "12px 16px", 
  marginBottom: "16px", 
  borderRadius: "8px", 
  fontSize: "13px", 
  fontWeight: 600,
  color: status.type === "success" ? "#15803d" : "#b91c1c",
  background: status.type === "success" ? "#f0fdf4" : "#fef2f2",
  border: `1px solid ${status.type === "success" ? "#bbf7d0" : "#fecaca"}`,
  display: "flex",
  alignItems: "center",   // 🔥 THIS FIXES VERTICAL ALIGNMENT
  gap: "6px"
}}>
  {status.type === "success" ? (
    <CheckCircle size={18} />
  ) : (
    <AlertTriangle size={18} />
  )}
  <span>{status.message}</span>
</div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    style={{ 
                      ...submitBtn, 
                      opacity: loading ? 0.7 : 1, 
                      cursor: loading ? "not-allowed" : "pointer" 
                    }}
                    onMouseEnter={(e) => { if(!loading) e.currentTarget.style.background = "#1e3260" }}
                    onMouseLeave={(e) => { if(!loading) e.currentTarget.style.background = "#0a1628" }}
                  >
                    {loading ? "Sending Message..." : <>Send Message <Send size={16} /></>}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <style>{`.contact-split{display:grid;grid-template-columns:1fr 1.4fr;gap:48px;align-items:start;} @media(max-width:860px){.contact-split{grid-template-columns:1fr!important}}`}</style>
    </main>
  );
}

const inputStyle = { display: "block", width: "100%", padding: "12px 15px", borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 14, fontFamily: "var(--font-body)", outline: "none", background: "#fafafa", boxSizing: "border-box" };
const submitBtn = { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", background: "#0a1628", color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontSize: 14, fontWeight: 700, fontFamily: "var(--font-body)", transition: "background 0.2s" };