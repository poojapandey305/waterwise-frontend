// importing React and useState hook
// useState is used to manage form input values and error message
import React, { useState } from "react";

// useNavigate is used to redirect user after successful login
// Link is used for navigation without page reload
import { useNavigate, Link } from "react-router-dom";

// importing css file for login page styling
import "./LoginPage.css";

function LoginPage() {

  // navigate is used to programmatically move to another route
  const navigate = useNavigate();

  // state to store username input
  const [username, setUsername] = useState("");

  // state to store password input
  const [password, setPassword] = useState("");

  // state to store error message
  const [error, setError] = useState("");

  // function to handle login form submission
  const handleLogin = async (e) => {
    e.preventDefault(); // prevents page refresh
    setError(""); // clear previous errors

    // basic validation for empty fields
    if (username.trim() === "" || password.trim() === "") {
      setError("Username and password are required");
      return;
    }

    try {
      // TEMPORARY frontend-only login logic
      // storing user data in localStorage
      // this will be replaced with backend authentication later
      localStorage.setItem("user", JSON.stringify({ username }));

      // redirect user after successful login
      navigate("/");
    } catch (err) {
      // show error message if login fails
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      {/* login form */}
      <form onSubmit={handleLogin} className="login-form">

        {/* username input field */}
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* password input field */}
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* display error message if validation fails */}
        {error && <p className="error-message">{error}</p>}

        {/* submit button */}
        <button type="submit" className="login-btn">
          Login
        </button>
      </form>

      {/* link to signup page for new users */}
      <p style={{ textAlign: "center", marginTop: "10px" }}>
        Don’t have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default LoginPage;