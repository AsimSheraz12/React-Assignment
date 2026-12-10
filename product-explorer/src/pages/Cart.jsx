import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center my-5">
        <h4>Your cart is empty</h4>
        <Link to="/" className="btn btn-primary mt-2">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <>
      <h3 className="mb-3">Your Cart</h3>
      <ul className="list-group mb-3">
        {cart.map((item) => (
          <li key={item.id} className="list-group-item d-flex align-items-center gap-3 flex-wrap">
            <img src={item.thumbnail} alt={item.title} width={70} height={70} style={{ objectFit: "contain" }} />
            <div className="flex-grow-1">
              <Link to={`/product/${item.id}`} className="fw-semibold text-decoration-none">
                {item.title}
              </Link>
              <div className="text-muted">${item.price}</div>
            </div>
            <div className="btn-group">
              <button className="btn btn-outline-secondary btn-sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <span className="btn btn-light btn-sm disabled">{item.quantity}</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <strong style={{ width: 90 }} className="text-end">
              ${(item.price * item.quantity).toFixed(2)}
            </strong>
            <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="d-flex justify-content-between align-items-center">
        <button className="btn btn-outline-danger" onClick={clearCart}>Clear Cart</button>
        <h4>Total: ${totalPrice.toFixed(2)}</h4>
      </div>
    </>
  );
}
