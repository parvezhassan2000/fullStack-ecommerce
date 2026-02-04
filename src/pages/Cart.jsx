import { useContext } from "react";
import CartContext from "../store/cart-context";

export default function Cart() {
  const cartCtx = useContext(CartContext);

  const totalAmount = cartCtx.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartCtx.items.length === 0) {
    return <h3 className="text-center mt-5">Your cart is empty</h3>;
  }

  return (
    <div className="container mt-5">
      <h2>Your Cart</h2>

      {cartCtx.items.map(item => (
        <div
          key={item.id}
          className="d-flex justify-content-between border p-2 mb-2"
        >
          <div>
            <h5>{item.title}</h5>
            <p>
              ₹{item.price} × {item.quantity}
            </p>
          </div>

          <button
            className="btn btn-danger"
            onClick={() => cartCtx.removeItem(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h4>Total: ₹{totalAmount}</h4>
    </div>
  );
}
