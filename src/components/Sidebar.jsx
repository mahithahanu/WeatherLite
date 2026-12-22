import { NavLink, useNavigate } from "react-router-dom";

import {CloudSun,Cloud,MapPin,Heart,LogOut} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("favourites");
    navigate("/");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <CloudSun size={30} />
        <h2>WeatherLite</h2>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/dashboard" className="sidebar-link">
          <Cloud size={20} />
          <span>Weather</span>
        </NavLink>

        <NavLink to="/cities" className="sidebar-link">
          <MapPin size={20} />
          <span>Cities</span>
        </NavLink>

        <NavLink to="/favourites" className="sidebar-link">
          <Heart size={20} />
          <span>Favourite Cities</span>
        </NavLink>
      </nav>

      <button className="logout-button" onClick={handleLogout}>
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;