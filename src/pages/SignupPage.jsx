

// importing React and useState hook
// useState is used to manage form input values and error message
import React, { useState } from "react";

// useNavigate is used to redirect user after successful signup
// Link is used for navigation without page reload
import { useNavigate, Link } from "react-router-dom";

// importing css file for signup page styling
import "./SignupPage.css";

function SignupPage() {

  // navigate is used to programmatically move to another route
  const navigate = useNavigate();

  // state to store username input
  const [username, setUsername] = useState("");

  // state to store password input
  const [password, setPassword] = useState("");

  // state to store error message
  const [error, setError] = useState("");

  // function to handle signup form submission
  const handleSignup = async (e) => {
    e.preventDefault(); // prevents page refresh
    setError(""); // clear previous errors

    // basic validation for empty fields
    if (username.trim() === "" || password.trim() === "") {
      setError("Username and password are required");
      return;
    }

    try {
      // frontend-only signup logic
      // saving user data temporarily in localStorage
      // this will be replaced with backend API later
      localStorage.setItem("user", JSON.stringify({ username }));

      // redirect user to login page after signup
      navigate("/login");
    } catch (err) {
      
      setError("Signup failed. Please try again.");
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>

      {/* signup form */}
      <form onSubmit={handleSignup} className="signup-form">

        {/* username input field */}
        <label>Username</label>
        <input
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* password input field */}
        <label>Password</label>
        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* display error message if validation fails */}
        {error && <p className="error-message">{error}</p>}

        {/* submit button */}
        <button type="submit" className="signup-btn">
          Create Account
        </button>
      </form>

      {/* link to login page for existing users */}
      <p style={{ textAlign: "center", marginTop: "10px" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default SignupPage;