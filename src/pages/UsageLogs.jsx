// pages/UsageLogs.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UsageLogs() {
  const userId = localStorage.getItem("userId");
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/logs/user/${userId}`)
      .then(res => res.json())
      .then(data => setLogs(data));
  }, [userId]);

  return (
    <div >
      <h2>Usage Logs</h2>
      {logs.map(log => (
        <div key={log.logId}>
          {log.date} — {log.usageLiters} L
        </div>
      ))}
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}
