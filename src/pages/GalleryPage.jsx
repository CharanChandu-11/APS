import { useState, useMemo } from "react";
import PageHero from "../components/ui/PageHero";
import { Section, Container } from "../components/ui";
import { useInView } from "../hooks/useInView";
import { useGallery } from "../data/constants";
import { Search, X } from "lucide-react";

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [ref, inView] = useInView(0.05); // Very low threshold for safety
  
  const { GALLERY_IMAGES, loading } = useGallery();

  // Extract unique categories from the live data
  const CATEGORIES = useMemo(() => {
    if (!GALLERY_IMAGES || GALLERY_IMAGES.length === 0) return ["All"];
    const uniqueCats = new Set(GALLERY_IMAGES.map(img => img.category));
    return ["All", ...Array.from(uniqueCats)];
  }, [GALLERY_IMAGES]);

  // Filter logic
  const filteredImages = useMemo(() => {
    if (active === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter(img => img.category === active);
  }, [GALLERY_IMAGES, active]);

  return (
    <main style={{ background: "#f8faff", minHeight: "100vh" }}>
      <PageHero
        title="Photo Gallery"
        subtitle="Moments that capture the spirit and achievements of our school community."
        breadcrumb={[{ label: "Gallery" }]}
      />

      <Section style={{ background: "#fff", minHeight: "60vh" }}>
        <Container>
          {loading ? (
            <div style={{ textAlign: "center", padding: "100px 0", color: "#94a3b8", fontFamily: "var(--font-body)" }}>
              Loading gallery...
            </div>
          ) : (
            <>
              {/* Category Tabs */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 44 }}>
                {CATEGORIES.map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => setActive(cat)}
                    style={{
                      padding: "10px 24px", 
                      borderRadius: 100, 
                      border: "1px solid",
                      fontSize: 13, 
                      fontWeight: 600, 
                      cursor: "pointer",
                      fontFamily: "var(--font-body)", 
                      transition: "all 0.3s ease",
                      background: active === cat ? "#0a1628" : "transparent",
                      color: active === cat ? "#fff" : "#0a1628",
                      borderColor: active === cat ? "#0a1628" : "#e2e8f0",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Image Grid */}
              <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                {filteredImages.length === 0 ? (
                  <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#94a3b8" }}>
                    No images found for this category.
                  </div>
                ) : (
                  filteredImages.map((image, i) => (
                    <div 
                      key={image.id || i} 
                      onClick={() => setLightbox(image)}
                      style={{
                        borderRadius: 12, 
                        overflow: "hidden", 
                        aspectRatio: "4/3",
                        cursor: "pointer", 
                        position: "relative", 
                        background: "#0a1628", 
                        // SAFETY FIX: If loading is done, we show the images even if observer fails
                        opacity: inView || !loading ? 1 : 0, 
                        transform: inView || !loading ? "translateY(0)" : "translateY(20px)",
                        transition: `opacity 0.6s ease ${i * 0.05}s, transform 0.6s ease ${i * 0.05}s`,
                      }}
                      className="gallery-card"
                    >
                      <img 
                        src={image.url} 
                        alt={image.title}
                        loading="lazy"
                        style={{ 
                          width: "100%", 
                          height: "100%", 
                          objectFit: "cover", 
                          display: "block",
                          transition: "transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)" 
                        }} 
                      />
                      
                      {/* Hover Overlay */}
                      <div 
                        className="hover-overlay"
                        style={{ 
                          position: "absolute", 
                          inset: 0, 
                          background: "rgba(10,22,60,0)", 
                          transition: "all 0.4s ease", 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center", 
                          zIndex: 2
                        }}
                      >
                        <div className="search-icon-wrapper" style={{ 
                          opacity: 0, 
                          transform: "scale(0.5)", 
                          transition: "all 0.3s ease",
                          background: "#c9a84c", 
                          padding: 12,
                          borderRadius: "50%",
                          display: "flex"
                        }}>
                          <Search color="#0a1628" size={24} />
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </Container>
      </Section>

      {/* Internal CSS */}
      <style>{`
        .gallery-card:hover img { transform: scale(1.1); }
        .gallery-card:hover .hover-overlay { background: rgba(10, 22, 40, 0.7); }
        .gallery-card:hover .search-icon-wrapper { opacity: 1; transform: scale(1); }
      `}</style>

      {/* Lightbox */}
      {lightbox && (
        <div 
          onClick={(e) => e.target === e.currentTarget && setLightbox(null)}
          style={{ 
            position: "fixed", 
            inset: 0, 
            background: "rgba(6, 15, 31, 0.98)", 
            zIndex: 10000, 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            justifyContent: "center", 
            padding: 24 
          }}
        >
          <button 
            onClick={() => setLightbox(null)}
            style={{ 
              position: "absolute", 
              top: 24, 
              right: 24, 
              background: "rgba(255,255,255,0.1)", 
              border: "1px solid rgba(255,255,255,0.2)", 
              color: "#fff", 
              cursor: "pointer", 
              padding: 12, 
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <X size={24} />
          </button>

          <img 
            src={lightbox.url} 
            alt={lightbox.title} 
            style={{ 
              maxWidth: "90%", 
              maxHeight: "75vh", 
              borderRadius: 12, 
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              objectFit: "contain",
              background: "#000"
            }} 
          />
          
          <div style={{ color: "#fff", textAlign: "center", marginTop: 28, maxWidth: 700 }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, marginBottom: 12, color: "#c9a84c" }}>
              {lightbox.title}
            </h3>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.8)", lineHeight: 1.6, fontFamily: "var(--font-body)" }}>
              {lightbox.description}
            </p>
            <div style={{ 
              marginTop: 16, 
              display: "inline-block", 
              padding: "6px 16px", 
              background: "rgba(201, 168, 76, 0.2)", 
              color: "#c9a84c", 
              border: "1px solid rgba(201, 168, 76, 0.3)",
              borderRadius: 20, 
              fontSize: 12, 
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 1
            }}>
              {lightbox.category}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}