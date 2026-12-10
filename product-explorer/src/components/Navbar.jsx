import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          🛍️ Product Explorer
        </Link>
        <Link to="/cart" className="btn btn-outline-light">
          🛒 Cart <span className="badge bg-danger">{totalItems}</span>
        </Link>
      </div>
    </nav>
  );
}
