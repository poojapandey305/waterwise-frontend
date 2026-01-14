
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div style={{ textAlign: "center" }}>
      {/* application title shown on home page */}
      <h1 style={{ textAlign: "center" }}>WaterWise</h1>

      {/* short description of what the app does */}
      <p>Track your water usage efficiently</p>

      {/* link to login page */}
      <Link to="/login">
        <button
          style={{
            width: "25%",
            marginBottom: "10px",
            display: "block",
            margin: "0 auto 10px",
          }}
        >
          Login
        </button>
      </Link>

      {/* link to signup page */}
      <Link to="/signup">
        <button
          style={{
            width: "25%",
            marginBottom: "10px",
            display: "block",
            margin: "0 auto 10px",
          }}
        >
          Sign Up
        </button>
      </Link>
    </div>
  );
}