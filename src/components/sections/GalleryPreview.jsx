import { useInView } from "../../hooks/useInView";
import { useGallery } from "../../data/constants";
import { Section, Container, SectionTitle, Button } from "../ui";

export default function GalleryPreview() {
  const [ref, inView] = useInView();
  
  // 1. Call the hook to get live data
  const { GALLERY_IMAGES, loading } = useGallery();

  // 2. We only want to show a preview (first 8 images) on this section
  const previewImages = GALLERY_IMAGES.slice(0, 8);

  return (
    <Section
      id="gallery"
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #142240 100%)",
      }}
    >
      <Container>
        <SectionTitle
          tag="Gallery"
          title="Campus Life in Pictures"
          subtitle="A visual journey through our vibrant school community."
          light
        />

        {/* ── Photo Grid ── */}
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridAutoRows: "180px",
            gap: 10,
            marginBottom: 40,
          }}
          className="gallery-grid"
        >
          {loading ? (
             <div style={{ gridColumn: "1 / -1", textAlign: "center", color: "rgba(255,255,255,0.6)", padding: "40px", fontFamily: "var(--font-body)" }}>
               Loading gallery...
             </div>
          ) : (
            previewImages.map((image, i) => (
              <GalleryTile key={image.id || i} image={image} index={i} inView={inView} />
            ))
          )}
        </div>

        {/* ── CTA ── */}
        <div style={{ textAlign: "center" }}>
          <Button variant="primary">View Full Gallery →</Button>
        </div>
      </Container>

      <style>{`
        .gallery-grid { grid-template-columns: repeat(4, 1fr); }
        @media (max-width: 900px) { .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .gallery-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function GalleryTile({ image, index, inView }) {
  // Make some tiles tall for a masonry-like feel
  const isTall = index === 0 || index === 5;

  return (
    <div
      style={{
        gridRow: isTall ? "span 2" : "span 1",
        borderRadius: 10,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        opacity: inView ? 1 : 0,
        transition: `opacity 0.6s ease ${index * 0.07}s`,
      }}
      // Moving hover events to the parent div prevents jitter when the mouse crosses the overlay!
      onMouseEnter={(e) => {
        const imgEl = e.currentTarget.querySelector('img');
        const overlayEl = e.currentTarget.querySelector('.gold-overlay');
        if (imgEl) {
          imgEl.style.transform = "scale(1.07)";
          imgEl.style.filter = "brightness(1.1)";
        }
        if (overlayEl) {
          overlayEl.style.background = "rgba(201,168,76,0.18)";
        }
      }}
      onMouseLeave={(e) => {
        const imgEl = e.currentTarget.querySelector('img');
        const overlayEl = e.currentTarget.querySelector('.gold-overlay');
        if (imgEl) {
          imgEl.style.transform = "scale(1)";
          imgEl.style.filter = "brightness(1)";
        }
        if (overlayEl) {
          overlayEl.style.background = "rgba(201,168,76,0)";
        }
      }}
    >
      <img
        src={image.url}
        alt={image.title || `Gallery ${index + 1}`}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform 0.42s ease, filter 0.42s ease",
        }}
      />

      {/* Gold overlay on hover */}
      <div
        className="gold-overlay"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(201,168,76,0)",
          transition: "background 0.3s ease",
          pointerEvents: "none", // This ensures the mouse doesn't get blocked by the overlay
        }}
      />
    </div>
  );
}