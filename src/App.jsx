import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import UsageLogs from "./pages/UsageLogs";
import SetGoals from "./pages/SetGoals";
import Profile from "./pages/Profile";
import About from "./pages/About";
import SignupPage from "./pages/SignupPage";

export default function App() {
  return (

    <div className="app-box" >
    <Navbar />


    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/logs" element={<UsageLogs />} />
      <Route path="/goals" element={<SetGoals />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/about" element={<About />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>

    </div>
  );
}
