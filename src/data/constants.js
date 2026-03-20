  import {
    School,
    MonitorSmartphone,
    Theater,
    FlaskConical,
    Library,
    Trophy,
    Medal,
    Award,
    Cpu,
    Leaf,
  } from "lucide-react";
  import { useState, useEffect } from "react";
  // ─── NAVIGATION ─────────────────────────────────────────────
  export const NAV_LINKS = [
    "Home",
    "About",
    "Academics",
    "Activities",
    "Faculty",
    "Admissions",
    "Gallery",
    "Contact",
  ];

  // ─── HIGHLIGHTS ─────────────────────────────────────────────
  export const HIGHLIGHTS = [
    {
      icon: School,
      title: "7 Acre Campus",
      desc: "Sprawling green campus in the heart of Kurukshetra city",
    },
    {
      icon: MonitorSmartphone,
      title: "105 Smart Classrooms",
      desc: "Well-furnished, air-conditioned, technology-enabled rooms",
    },
    {
      icon: Theater,
      title: "2000-Seat Auditorium",
      desc: "State-of-the-art auditorium for events and performances",
    },
    {
      icon: FlaskConical,
      title: "Science Laboratories",
      desc: "Modern, fully-equipped physics, chemistry & biology labs",
    },
    {
      icon: Library,
      title: "Library & AV Rooms",
      desc: "Rich library with audio-visual learning infrastructure",
    },
    {
      icon: Trophy,
      title: "Sports Playgrounds",
      desc: "Extensive multi-sport playgrounds for holistic development",
    },
  ];

  // ─── NOTICES ────────────────────────────────────────────────
  export function useNotices() {
    const [NOTICES, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchNotices = async () => {
        try {
          const response = await fetch("https://school.kgit.in/api/v1/public/announcements");
          const json = await response.json();

          if (json.success && json.data) {
            // Map the API data to match your frontend's expected format
            const formattedNotices = json.data.map(item => {
              // Convert the audience into a UI tag
              let tag = "Notice";
              if (item.audience === "students") tag = "Academic";
              else if (item.audience === "parents") tag = "Event";
              else if (item.audience === "employees") tag = "Staff";
              else if (item.audience === "all") tag = "General";

              // Make it "hot" if it was published recently (e.g., within the last 7 days)
              const publishDate = new Date(item.publish_date);
              const isRecent = (new Date() - publishDate) < 7 * 24 * 60 * 60 * 1000;

              // Format date nicely (e.g., "Mar 8, 2026")
              const month = publishDate.toLocaleString('default', { month: 'short' });
              const day = publishDate.getDate();
              const year = publishDate.getFullYear();

              return {
                id: item.id,
                date: `${month} ${day}, ${year}`,
                title: item.title,
                tag: tag,
                hot: isRecent,
                excerpt: item.excerpt // Kept just in case you want to show descriptions later!
              };
            });
            
            setNotices(formattedNotices);
          }
        } catch (err) {
          console.error("Failed to fetch notices, using fallback:", err);
          // Fallback data just in case the API goes offline
          setNotices([
            { date: "Mar 2026", title: "Admissions Open for 2026–27", tag: "Admissions", hot: true },
            { date: "Feb 2026", title: "Pariksha Pe Charcha 2026", tag: "Event" },
          ]);
        } finally {
          setLoading(false);
        }
      };

      fetchNotices();
    }, []);

    return { NOTICES, loading };
  }

  export const NOTICE_TAG_COLORS = {
    Admissions: "#dc2626",
    Event: "#2563eb",
    Celebration: "#7c3aed",
    Sports: "#059669",
    Academic: "#d97706",
    Notice: "#64748b",
    General: "#059669",
    Staff: "#7c3aed"
  };
  // ─── ACHIEVEMENTS ───────────────────────────────────────────
  export const ACHIEVEMENTS = [
    {
      icon: Medal,
      title: "Board Toppers",
      desc: "Consistent 100% results in CBSE Class X & XII Boards",
    },
    {
      icon: Trophy,
      title: "Sports Champions",
      desc: "State-level champions in athletics, kabaddi & cricket",
    },
    {
      icon: Award,
      title: "Cultural Excellence",
      desc: "National winners in debate, dance & literary events",
    },
    {
      icon: Cpu,
      title: "Innovation Awards",
      desc: "District winner at Atal Innovation Mission 2025",
    },
    {
      icon: Leaf,
      title: "Eco Green School",
      desc: "Recognized as Green & Clean School by Haryana Govt.",
    },
    {
      icon: School,
      title: "CBSE Affiliation",
      desc: "Affiliated school with excellence certification since 1981",
    },
  ];

  // ─── ACTIVITIES ─────────────────────────────────────────────
  // ─── ACTIVITIES / EVENTS ─────────────────────────────────────────────

  const FALLBACK_ACTIVITIES = [
    { title: "Annual Sports Day", category: "Sports", color: "#1e40af", img: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=600&q=80", description: "The Annual Sports Day featuring athletics, team sports, and fun games for all students." },
    { title: "Science Exhibition", category: "Academic", color: "#065f46", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80", description: "Students showcase their innovative science projects and models." },
    { title: "Cultural Fest", category: "Culture", color: "#7c2d12", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80", description: "The annual cultural program featuring dance, music, drama performances." },
  ];

  export function useActivities() {
    const [ACTIVITIES, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchActivities = async () => {
        try {
          const response = await fetch("https://school.kgit.in/api/v1/public/events");
          const json = await response.json();

          if (json.success && json.data) {
            const formattedActivities = json.data.map((item) => {
              
              // Map the API event type to UI colors and images
              let imgUrl = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80"; 
              let color = "#3b0764"; 

              if (item.type === "sports") {
                imgUrl = "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=600&q=80";
                color = "#1e40af"; 
              } else if (item.type === "academic" || item.type === "meeting") {
                imgUrl = "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80";
                color = "#065f46"; 
              } else if (item.type === "cultural") {
                imgUrl = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80";
                color = "#7c2d12"; 
              }

              return {
                id: item.id,
                title: item.title,
                category: item.type_text,
                color: color,
                img: item.image || imgUrl, 
                date: item.start_date_formatted,
                // 👇 THIS IS THE MAGIC LINE 👇
                description: item.description || item.excerpt 
              };
            });

            setActivities(formattedActivities);
          }
        } catch (err) {
          console.error("Failed to fetch activities, using fallback:", err);
          setActivities(FALLBACK_ACTIVITIES);
        } finally {
          setLoading(false);
        }
      };

      fetchActivities();
    }, []);

    return { ACTIVITIES, loading };
  }

  // ─── GALLERY ────────────────────────────────────────────────
  // ─── GALLERY ────────────────────────────────────────────────
  // ─── GALLERY ────────────────────────────────────────────────

  // Fallback data just in case the API goes down
  const FALLBACK_GALLERY = [
    { id: "fb1", url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80", title: "School Building", category: "Campus", description: "Main campus building." },
    { id: "fb2", url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80", title: "Classroom", category: "Academic", description: "Modern smart classrooms." },
    { id: "fb3", url: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80", title: "Graduation", category: "Events", description: "Annual graduation ceremony." },
    { id: "fb4", url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80", title: "Students", category: "Campus Life", description: "Students collaborating on a project." },
  ];
export function useGallery() {
  const [GALLERY_IMAGES, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch("https://school.kgit.in/api/v1/public/gallery");
        const json = await response.json();

        if (json.success && json.data) {
          const formattedGallery = json.data.map(item => ({
            id: item.id,
            url: item.image_url, 
            thumbnail: item.thumbnail_url, 
            title: item.title,
            description: item.description,
            category: item.category_text // This will be "Sports Day", "Achievements", etc.
          }));
          
          setGalleryImages(formattedGallery);
        }
      } catch (err) {
        console.error("Gallery fetch error:", err);
        setGalleryImages(FALLBACK_GALLERY);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return { GALLERY_IMAGES, loading };
}
  // ─── SCHOOL INFO ────────────────────────────────────────────
  const FALLBACK_INFO = {
    name: "Aggarsain Public School",
    city: "Kurukshetra",
    established: "1981",
    address: "Sector 13, U.E. Kurukshetra – 136118, Haryana",
    phone: "+91-1744-220910",
    email: "aps@aggarsainpublicschool.ac.in",
    hours: "Mon–Sat: 8:00 AM – 3:00 PM",
    mapSrc: "https://www.google.com/maps?q=XVC4+FQ8,+Sector+13,+Urban+Estate,+Kurukshetra,+Haryana+136118&output=embed",
  };

  export function useSchoolInfo() {
    // Name the state exactly what you want it to be called
    const [SCHOOL_INFO, setSchoolInfo] = useState(FALLBACK_INFO);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchSchoolInfo = async () => {
        try {
          const response = await fetch("https://school.kgit.in/api/v1/public/school-info");
          const json = await response.json();

          if (json.success && json.data) {
            setSchoolInfo({
              name: json.data.name || FALLBACK_INFO.name,
              city: FALLBACK_INFO.city,
              established: json.data.established_year || FALLBACK_INFO.established,
              address: json.data.address || FALLBACK_INFO.address,
              phone: json.data.phone || FALLBACK_INFO.phone,
              email: json.data.email || FALLBACK_INFO.email,
              hours: FALLBACK_INFO.hours,
              mapSrc: FALLBACK_INFO.mapSrc,
            });
          }
        } catch (err) {
          console.error("Failed to fetch school info, using fallback:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchSchoolInfo();
    }, []);

    return { SCHOOL_INFO, loading };
  }

  // ─── SCHOOL AT A GLANCE ─────────────────────────────────────
  export const SCHOOL_GLANCE = [
    ["Founded", "1981"],
    ["Affiliation", "CBSE, New Delhi"],
    ["Classes", "Nursery – XII"],
    ["Medium", "English"],
    ["Session", "April – March"],
    ["Campus", "7 Acres"],
  ];

  // ─── QUICK LINKS ────────────────────────────────────────────
  export const QUICK_LINKS = [
    "Home",
    "About Us",
    "Academics",
    "Activities",
    "Faculty",
    "Admissions",
    "Gallery",
    "Contact",
  ];

  export const ACADEMIC_LINKS = [
    "Primary School",
    "Middle School",
    "Secondary School",
    "Sr. Secondary",
    "Science Stream",
    "Commerce Stream",
  ];