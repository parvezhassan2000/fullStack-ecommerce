import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../../store/auth-context";
import CartContext from "../../store/cart-context";

export default function Navbar() {
  const authCtx = useContext(AuthContext);
  const cartCtx = useContext(CartContext);
  const navigate = useNavigate();

  const logoutHandler = () => {
    authCtx.logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      {/* Brand */}
      <NavLink className="navbar-brand" to="/home">
        EcomPro
      </NavLink>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="mainNavbar">
        {/* Center Menu */}
        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-3">
          <li className="nav-item">
            <NavLink className="nav-link" to="/home">
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
          </li>
          <li className="nav-item">
  <NavLink className="nav-link" to="/contact">
    Contact Us
  </NavLink>
</li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/products">
              Products
            </NavLink>
          </li>

          {!authCtx.isLoggedIn && (
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
          )}

          {authCtx.isLoggedIn && (
            <li className="nav-item">
              <button
                className="btn btn-link nav-link"
                onClick={logoutHandler}
              >
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Right Cart */}
        <div className="d-flex">
          <NavLink
            to={authCtx.isLoggedIn ? "/cart" : "/login"}
            className="btn btn-outline-light position-relative"
          >
            Cart
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartCtx.totalItems}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
//