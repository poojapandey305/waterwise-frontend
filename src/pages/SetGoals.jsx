// useState is used to store goal values
// useEffect is used to load existing goals when page loads
import { useEffect, useState } from "react";

// Link is used for navigation without page reload
import { Link } from "react-router-dom";

export default function SetGoals() {

  // getting logged-in user id from localStorage
  const userId = localStorage.getItem("userId");

  // state to store daily water limit
  const [daily, setDaily] = useState(0);

  // state to store monthly water limit
  const [monthly, setMonthly] = useState(0);

  // useEffect runs when the component loads
  // fetches current goal values from backend
  useEffect(() => {
    fetch(`http://localhost:8080/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        setDaily(data.dailyLimitLiters);
        setMonthly(data.monthlyLimitLiters);
      });
  }, [userId]);

  // function to save updated goal values
  // sends PUT request to backend
  const save = () => {
    fetch(`http://localhost:8080/api/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dailyLimitLiters: daily,
        monthlyLimitLiters: monthly
      })
    });
  };

  return (
    <div>
      <h2>Set Goals</h2>

      {/* input field for daily water limit */}
      <input
        type="number"
        value={daily}
        onChange={e => setDaily(e.target.value)}
      />

      {/* input field for monthly water limit */}
      <input
        type="number"
        value={monthly}
        onChange={e => setMonthly(e.target.value)}
      />

      {/* button to save updated goals */}
      <button onClick={save}>Save</button>

      {/* link to go back to dashboard */}
      <Link to="/dashboard">Back</Link>
    </div>
  );
}