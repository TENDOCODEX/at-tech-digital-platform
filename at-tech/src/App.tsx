import AssistanceDashboard from "./dashboards/AssistanceDashboard";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import FindAssistance from "./pages/FindAssistance";
import Suppliers from "./pages/Suppliers";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="navbar">
        <Link to="/" className="logo">AT Tech</Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/find-assistance">Find Assistance</Link>
          <Link to="/about">About Us</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login">Log In</Link>
          <Link to="/register" className="btn">Join Us</Link>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/find-assistance" element={<FindAssistance />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/assistance-dashboard"
  element={<AssistanceDashboard />}
/>
      </Routes>
    </>
  );
}