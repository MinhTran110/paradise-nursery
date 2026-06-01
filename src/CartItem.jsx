import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from './CartSlice';
import './CartItem.css';

function CartItem() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setCheckoutMsg('🛍️ Coming Soon! Checkout is under construction.');
    setTimeout(() => setCheckoutMsg(''), 3000);
  };

  const handleContinueShopping = () => {
    navigate('/plants');
  };

  return (
    <div className="cart-page">
      {/* Navbar */}
      <nav className="cart-nav">
        <div className="nav-brand" onClick={() => navigate('/')}>
          🌿 Paradise Nursery
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate('/')}>Home</button>
          <button className="nav-link" onClick={() => navigate('/plants')}>Plants</button>
          <button className="nav-link active">
            🛒 Cart {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </button>
        </div>
      </nav>

      <div className="cart-container">
        <h1 className="cart-title">🛒 Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon">🌱</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants yet.</p>
            <button className="btn-continue" onClick={handleContinueShopping}>
              Browse Plants
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items-list">
              {cartItems.map((item) => {
                const itemTotal = (item.price * item.quantity).toFixed(2);
                return (
                  <div key={item.id} className="cart-item">
                    <div className="item-thumb">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p className="unit-price">Unit Price: ${item.price.toFixed(2)}</p>
                    </div>
                    <div className="item-controls">
                      <button
                        className="qty-btn"
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <div className="item-total">
                      ${itemTotal}
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => dispatch(removeItem(item.id))}
                      aria-label="Remove item"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Items ({totalItems})</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="free-ship">{totalAmount >= 50 ? 'FREE 🎉' : '$5.99'}</span>
              </div>
              {totalAmount < 50 && (
                <p className="free-ship-hint">
                  Add ${(50 - totalAmount).toFixed(2)} more for free shipping!
                </p>
              )}
              <div className="summary-divider" />
              <div className="summary-total">
                <span>Total</span>
                <span className="total-price">
                  ${(totalAmount + (totalAmount >= 50 ? 0 : 5.99)).toFixed(2)}
                </span>
              </div>

              {checkoutMsg && (
                <div className="checkout-msg">{checkoutMsg}</div>
              )}

              <button className="btn-checkout" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
              <button className="btn-continue" onClick={handleContinueShopping}>
                ← Continue Shopping
              </button>
              <button
                className="btn-clear"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartItem;
