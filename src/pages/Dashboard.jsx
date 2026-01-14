

// importing required React hooks
// useState is used to store data (user and logs)
// useEffect is used to run code when the component loads
import { useEffect, useState } from "react";

// Link is used for client-side navigation without page reload
import { Link } from "react-router-dom";

export default function Dashboard() {

  // getting logged-in user id from localStorage
  // this id is used to fetch user-specific data
  const userId = localStorage.getItem("userId");

  // state to store water usage logs of the user
  const [logs, setLogs] = useState([]);

  // state to store user details (like daily limit)
  const [user, setUser] = useState({});

  // useEffect runs when the component loads
  // and whenever userId changes
  useEffect(() => {

    // fetch user details using userId
    fetch(`http://localhost:8080/api/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));

    // fetch water usage logs for the user
    fetch(`http://localhost:8080/api/logs/user/${userId}`)
      .then(res => res.json())
      .then(data => setLogs(data));

  }, [userId]);

  // calculating total daily water usage
  // reduce loops through logs and adds usageLiters
  const dailyUsage = logs.reduce(
    (sum, l) => sum + l.usageLiters,
    0
  );

  return (
    <div>
      <h2>Dashboard</h2>

      {/* card showing daily usage and limit */}
      <div className="card">
        <p>Daily Usage: {dailyUsage} L</p>
        <p>Daily Limit: {user.dailyLimitLiters} L</p>
      </div>

      {/* navigation links to other pages */}
      <div className="nav">
        <Link to="/logs">Logs</Link>
        <Link to="/goals">Goals</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}