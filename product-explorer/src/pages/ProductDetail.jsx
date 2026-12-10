import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductDetail() {
  const { id } = useParams(); // dynamic part of /product/:id
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setMainImage(data.thumbnail);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <Link to="/" className="btn btn-link mb-3">← Back to products</Link>
      <div className="row g-4">
        <div className="col-md-5">
          <img
            src={mainImage}
            alt={product.title}
            className="img-fluid bg-white rounded shadow-sm p-3 mb-2"
            style={{ maxHeight: 400, width: "100%", objectFit: "contain" }}
          />
          <div className="d-flex gap-2 flex-wrap">
            {product.images.map((img) => (
              <img
                key={img}
                src={img}
                alt=""
                width={70}
                height={70}
                className="border rounded bg-white"
                style={{ cursor: "pointer", objectFit: "contain" }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>
        <div className="col-md-7">
          <small className="text-muted text-capitalize">{product.category} • {product.brand}</small>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>⭐ {product.rating} &nbsp;|&nbsp; Stock: {product.stock}</p>
          <h3 className="text-success">${product.price}</h3>
          <button className="btn btn-primary" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
