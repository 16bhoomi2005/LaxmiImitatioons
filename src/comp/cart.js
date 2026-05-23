import { useAppContext } from '../Context';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import './cart.css';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartItemCount } = useAppContext();
  const { isAuthenticated } = useAuth0();

  if (!isAuthenticated) {
    return (
      <div className="cart-page">
        <div className="login-required">
          <h2>Please Login to View Your Cart</h2>
          <p>You need to be logged in to access your shopping cart.</p>
          <Link to="/" className="back-home-btn">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Your Shopping Cart ({getCartItemCount()} items)</h1>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet</p>
            <Link to="/shop" className="continue-shopping-btn">Continue Shopping</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="item-image" />
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-description">{item.description}</p>
                    <div className="item-controls">
                      <div className="quantity-control">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="quantity-btn"
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="remove-btn"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="item-price">
                    <span className="single-price">₹{parseInt(item.price.replace(/[^\d]/g, ''))}</span>
                    <span className="total-price">₹{parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
              <Link to="/shop" className="continue-shopping-btn">Continue Shopping</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;