import { Link } from "react-router-dom";

function Navbar() {
  const navStyle = {
    padding: "15px",
    background: "#f8f8f8",
    borderBottom: "1px solid #ccc",
    display: "flex",
    justifyContent: "space-around",
    fontWeight: "bold",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#333",
    padding: "8px 12px",
    borderRadius: "4px",
  };

  const hoverStyle = {
    ...linkStyle,
    background: "#ddd",
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>
        Login
      </Link>
      <Link to="/register" style={linkStyle}>
        Register
      </Link>
      <Link to="/dashboard" style={linkStyle}>
        Dashboard
      </Link>
      <Link to="/categories" style={linkStyle}>
        Categories
      </Link>
      <Link to="/create-ticket" style={linkStyle}>
        Create Ticket
      </Link>
    </nav>
  );
}

export default Navbar;
