import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="nav">
      <div>
        <Link to="/" style={{ fontWeight: 700 }}>MERN Enrollment</Link>
      </div>
      <div className="spacer"></div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {!token ? (
          <>
            <Link to="/register" className={location.pathname === "/register" ? "badge" : ""}>Register</Link>
            <Link to="/login" className={location.pathname === "/login" ? "badge" : ""}>Login</Link>
          </>
        ) : (
          <>
            <Link to="/enroll" className={location.pathname === "/enroll" ? "badge" : ""}>Enrollment</Link>
            <Link to="/" className={location.pathname === "/" ? "badge" : ""}>Home</Link>
            <button className="btn warn" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
