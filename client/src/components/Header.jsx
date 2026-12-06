import { Link, NavLink, useNavigate } from "react-router-dom";
import { apiFetch } from "../api.js";
import { useAuth } from "../context/auth.js";
import { useCart } from "../context/cart.js";
import "./Header.css";

function Header() {
  const { user, setUser, checking } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  // ends the session on the server, then clears the user here
  const handleLogout = async () => {
    try {
      await apiFetch("/logout", { method: "POST" });
    } finally {
      // runs even if the request fails, so the header never gets stuck logged in
      setUser(null);
      navigate("/");
    }
  };

  return (
    <header className="header">
      {/* logo always goes back to the product list */}
      <Link to="/" className="header__logo">
        <span className="header__mark" />
        KT Forge Store
      </Link>

      <nav className="header__nav">
        {/* end stops Products from staying active on every page */}
        <NavLink to="/" end>
          Products
        </NavLink>
        <NavLink to="/orders">Orders</NavLink>
      </nav>

      <div className="header__actions">
        <NavLink to="/cart" className="header__cart">
          Cart
          {/* only shows once something is in the cart */}
          {count > 0 && <span className="header__count">{count}</span>}
        </NavLink>
        {/* waits for the /auth/me check so logged in users don't see Log in flash first */}
        {!checking &&
          (user ? (
            <>
              <span className="header__user">{user.username}</span>
              <button
                type="button"
                className="button button--secondary"
                onClick={handleLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <Link to="/register" className="button">
                Sign up
              </Link>
            </>
          ))}
      </div>
    </header>
  );
}

export default Header;
