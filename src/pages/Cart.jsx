import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartTotal } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div className="empty-state">
        <h1>Your cart is empty</h1>
        <p>Looks like you haven&apos;t added any products yet.</p>
        <Link to="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <button type="button" className="btn btn-danger-outline" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <Link to={`/product/${item.id}`} className="cart-item-image-link">
              <img src={item.image} alt={item.title} className="cart-item-image" />
            </Link>

            <div className="cart-item-details">
              <Link to={`/product/${item.id}`} className="cart-item-title">
                {item.title}
              </Link>
              <p className="cart-item-price">${item.price.toFixed(2)} each</p>
            </div>

            <div className="cart-item-controls">
              <div className="qty-controls">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, -1)}
                  aria-label={`Decrease quantity of ${item.title}`}
                >
                  &minus;
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, 1)}
                  aria-label={`Increase quantity of ${item.title}`}
                >
                  +
                </button>
              </div>

              <span className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </span>

              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Grand Total</span>
          <strong className="grand-total">${cartTotal.toFixed(2)}</strong>
        </div>
        <div className="summary-actions">
          <Link to="/" className="btn btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
