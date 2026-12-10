import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card h-100 shadow-sm">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="card-img-top p-3"
          style={{ height: 200, objectFit: "contain" }}
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <small className="text-muted text-capitalize">{product.category}</small>
        <h6 className="card-title">{product.title}</h6>
        <p className="mb-1">⭐ {product.rating}</p>
        <h5 className="text-success">${product.price}</h5>
        <div className="mt-auto d-flex gap-2">
          <Link to={`/product/${product.id}`} className="btn btn-outline-primary btn-sm flex-fill">
            Details
          </Link>
          <button className="btn btn-primary btn-sm flex-fill" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
