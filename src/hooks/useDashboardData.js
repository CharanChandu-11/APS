import { useState, useEffect } from "react";

export function useDashboardData() {
  const [stats, setStats] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      // 1. Grab the secure token we saved during login
      const token = localStorage.getItem("aps_token");
      if (!token) return;

      const headers = {
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`
      };

      try {
        // 2. Fetch all three APIs at the exact same time for speed
        const [statsRes, notifRes, eventsRes] = await Promise.all([
          fetch("https://school.kgit.in/api/v1/dashboard/stats", { headers }),
          fetch("https://school.kgit.in/api/v1/dashboard/notifications", { headers }),
          fetch("https://school.kgit.in/api/v1/dashboard/upcoming-events", { headers })
        ]);

        const statsData = await statsRes.json();
        const notifData = await notifRes.json();
        const eventsData = await eventsRes.json();

        // 3. Save the live data into state
        if (statsData.success) setStats(statsData.data);
        if (notifData.success) setNotifications(notifData.data);
        if (eventsData.success) setEvents(eventsData.data);

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return { stats, notifications, events, loading };
}