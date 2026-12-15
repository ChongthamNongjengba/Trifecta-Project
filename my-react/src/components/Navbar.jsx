import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

function Navbar() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleLogout() {
    logout();
    setOpen(false);
    toast("You have been logged out");
    navigate("/");
  }

  return (
    <div className="navbar">
      <Link to="/" className="logo">Trifecta</Link>

      <div className="nav-links">
        <NavLink to="/health">Health</NavLink>
        <NavLink to="/skin">Skin</NavLink>
        <NavLink to="/nutrition">Nutrition</NavLink>
        <NavLink to="/mind">Mind</NavLink>
        <NavLink to="/daily">Daily-Routine</NavLink>
        <NavLink to="/saved">Saved</NavLink>

        {user ? (
          <div className="dropdown">
            <button onClick={() => setOpen(!open)}>{user.name.split(" ")[0]} ▾</button>
            {open && (
              <div className="dropdown-menu">
                <span>{user.email}</span>
                <button onClick={handleLogout}>Log out</button>
              </div>
            )}
          </div>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <button onClick={() => navigate("/signup")}>Sign up</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;
