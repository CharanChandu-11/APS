import { useState, useEffect } from "react";

export function useStudentData() {
  const [overview, setOverview] = useState(null);
  const [timetable, setTimetable] = useState(null);
  const [homework, setHomework] = useState([]);
  const [results, setResults] = useState([]);
  
  // New States for the remaining tabs
  const [profile, setProfile] = useState(null);
  const [attendance, setAttendance] = useState(null);
  const [fees, setFees] = useState(null);
  const [library, setLibrary] = useState([]);
  const [transport, setTransport] = useState(null);
  const [hostel, setHostel] = useState(null);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentData = async () => {
      const token = localStorage.getItem("aps_token");
      if (!token) return;

      const headers = {
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`
      };

      const API_BASE = "https://school.kgit.in/api/v1/student";

      try {
        const [
          dashRes, timeRes, hwRes, resRes, 
          profRes, attRes, feeRes, libRes, transRes, hostRes
        ] = await Promise.all([
          fetch(`${API_BASE}/dashboard`, { headers }),
          fetch(`${API_BASE}/timetable`, { headers }), // Grabs full weekly timetable
          fetch(`${API_BASE}/homework`, { headers }),
          fetch(`${API_BASE}/results`, { headers }),
          fetch(`${API_BASE}/profile`, { headers }),
          fetch(`${API_BASE}/attendance`, { headers }),
          fetch(`${API_BASE}/fees`, { headers }),
          fetch(`${API_BASE}/library/issued`, { headers }),
          fetch(`${API_BASE}/transport`, { headers }),
          fetch(`${API_BASE}/hostel`, { headers })
        ]);

        const dashData = await dashRes.json();
        const timeData = await timeRes.json();
        const hwData = await hwRes.json();
        const resData = await resRes.json();
        const profData = await profRes.json();
        const attData = await attRes.json();
        const feeData = await feeRes.json();
        const libData = await libRes.json();
        const transData = await transRes.json();
        const hostData = await hostRes.json();

        if (dashData.success) setOverview(dashData.data);
        if (timeData.success) setTimetable(timeData.data);
        if (hwData.success) setHomework(hwData.data);
        if (resData.success) setResults(resData.data);
if (profData.user) setProfile(profData); 
        else if (profData.success) setProfile(profData.data);        if (attData.success) setAttendance(attData.data);
        if (feeData.success) setFees(feeData.data);
        if (libData.success) setLibrary(libData.data);
        if (transData.success) setTransport(transData.data);
        if (hostData.success) setHostel(hostData.data);

      } catch (error) {
        console.error("Failed to fetch student data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  return { 
    overview, timetable, homework, results, 
    profile, attendance, fees, library, transport, hostel, 
    loading 
  };
}