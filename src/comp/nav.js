import React from 'react';
import { MdLocalShipping, MdShoppingCart } from 'react-icons/md'
import { AiOutlineSearch } from 'react-icons/ai'
import { useAuth0 } from "@auth0/auth0-react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAppContext } from '../Context';
import './nav.css'

function Nav() {

  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0()
  const { cartItems, getCartItemCount } = useAppContext();
  const navigate = useNavigate();

  const handleCartClick = () => {
    if (!isAuthenticated) {
      loginWithRedirect();
    } else {
      navigate('/cart');
    }
  };
  
  const placeholders = [
  "Search earrings...",
  "Search necklaces...",
  "Search bangles...",
  "Search bridal sets..."
];

const [placeholder, setPlaceholder] = React.useState("");
const [searchInput, setSearchInput] = React.useState("");
let index = 0;
let charIndex = 0;
let deleting = false;

React.useEffect(() => {
  const interval = setInterval(() => {
    const current = placeholders[index];

    if (!deleting) {
      setPlaceholder(current.slice(0, charIndex + 1));
      charIndex++;
      if (charIndex === current.length) deleting = true;
    } else {
      setPlaceholder(current.slice(0, charIndex - 1));
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        index = (index + 1) % placeholders.length;
      }
    }
  }, 120);

  return () => clearInterval(interval);
}, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate('/search', { state: { searchQuery: searchInput } });
    }
  };

  return (
    <div className="header">

      {/* TOP HEADER */}
<div className="top-header">
  <div className="icon">
    <MdLocalShipping />
    <p>
      Free Shipping on orders above <span>₹1000</span>
    </p>
  </div>

  <div className="top-right">
    <span>✨ Festive Sale Live</span>
    <span className="divider">|</span>
    <span>Easy Returns</span>
  </div>
</div>


      {/* MID HEADER */}
      <div className="mid-header">

        {/* LOGO */}
        <div className="logo">
          <img src="image/logo.png" alt="Laxmi Imitations" />
        </div>

        {/* SEARCH */}
        <div className="search-box">
          <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder={placeholder}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button 
            aria-label="search"
            type="submit"
          >
            <AiOutlineSearch />
          </button>
          </form>
        </div>

        {/* AUTH */}
        <div className="btn">
          <div className="cart-icon-wrapper" onClick={handleCartClick}>
            <MdShoppingCart className="cart-icon" />
            {getCartItemCount() > 0 && (
              <span className="cart-count">{getCartItemCount()}</span>
            )}
          </div>
          {isAuthenticated ? (
            <>
              <span className="user-name">
                Hi, {user?.given_name || user?.name}
              </span>
              <button
                className="logout-btn"
                onClick={() =>
                  logout({ logoutParams: { returnTo: window.location.origin } })
                }
              >
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => loginWithRedirect()}
            >
              Login
            </button>
          )}
        </div>

      </div>

      {/* NAV BAR */}
      <nav className="main-nav">
        <ul>
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={({ isActive }) => isActive ? "active" : ""}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>

    </div>
  )
}

export default Nav