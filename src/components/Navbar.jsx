import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "10px" }}>
        Login
      </Link>
      <Link to="/register" style={{ marginRight: "10px" }}>
        Register
      </Link>
      <Link to="/dashboard" style={{ marginRight: "10px" }}>
        Dashboard
      </Link>
      <Link to="/categories" style={{ marginRight: "10px" }}>
        Categories
      </Link>
      <Link to="/create-ticket" style={{ marginRight: "10px" }}>
        Create Ticket
      </Link>
    </nav>
  );
}

export default Navbar;
