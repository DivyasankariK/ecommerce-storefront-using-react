import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          ShopWave
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Products
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? 'nav-link cart-link active' : 'nav-link cart-link'
            }
          >
            Cart
            <span className="cart-badge" aria-label={`${cartCount} items in cart`}>
              {cartCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
