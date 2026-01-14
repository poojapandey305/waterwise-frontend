

// importing React hooks
// useState is used to store form values
// useEffect is used to load user data when page loads
import { useEffect, useState } from "react";

// Link is used for navigation without page refresh
import { Link } from "react-router-dom";

export default function Profile() {

  // getting logged-in user id from localStorage
  const userId = localStorage.getItem("userId");

  // state to store user email
  const [email, setEmail] = useState("");

  // state to store user address
  const [address, setAddress] = useState("");

  // useEffect runs when the component loads
  // fetches user details using userId
  useEffect(() => {
    fetch(`http://localhost:8080/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        setEmail(data.email);
        setAddress(data.address);
      });
  }, [userId]);

  // function to save updated user details
  // sends PUT request to backend
  const save = () => {
    fetch(`http://localhost:8080/api/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, address })
    });
  };

  return (
    <div>
      <h2>Profile</h2>

      {/* input field for updating email */}
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      {/* input field for updating address */}
      <input
        value={address}
        onChange={e => setAddress(e.target.value)}
      />

      {/* button to save updated profile */}
      <button onClick={save}>Save</button>

      {/* link to go back to dashboard */}
      <Link to="/dashboard">Back</Link>
    </div>
  );
}