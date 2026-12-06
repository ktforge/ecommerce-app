import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/auth.js";
import "./Header.css";

function Header() {
  const { user, checking } = useAuth();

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
        <NavLink to="/cart">Cart</NavLink>
        {/* waits for the /auth/me check so logged in users don't see Log in flash first */}
        {!checking &&
          (user ? (
            <span className="header__user">{user.username}</span>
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