import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Biodata App</Link>

      <div className="navbar-nav ms-auto">
        {!user ? (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link className="nav-link" to="/biodata-form">Biodata Form</Link>
            <Link className="nav-link" to="/my-biodata">My Biodata</Link>
            {user.role === "admin" && (
              <Link className="nav-link" to="/admin">Admin</Link>
            )}
            <button className="btn btn-sm btn-danger ms-2" onClick={onLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}