import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + (item.quantity * parseFloat(item.cost)), 0).toFixed(2);
  };

  const handleContinueShopping = (e) => {
    if (onContinueShopping) {
        onContinueShopping();
    }
  };

  const handleCheckoutShopping = (e) => {
    alert('Functionality to be added for future reference');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const calculateTotalCost = (item) => {
    return (item.quantity * parseFloat(item.cost)).toFixed(2);
  };

  return (
    <div className="cart-container" style={{ padding: '2rem 4rem', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem', color: '#333' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        {cart.map(item => (
          <div className="cart-item" key={item.name} style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <img className="cart-item-image" src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
            <div className="cart-item-details" style={{ marginLeft: '2rem', flex: 1 }}>
              <div className="cart-item-name" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50' }}>{item.name}</div>
              <div className="cart-item-cost" style={{ fontSize: '1.2rem', color: '#7f8c8d', margin: '0.5rem 0' }}>${item.cost}</div>
              <div className="cart-item-quantity" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)} style={{ padding: '5px 15px', fontSize: '1.5rem', cursor: 'pointer', backgroundColor: '#ecf0f1', border: 'none', borderRadius: '6px', transition: 'background-color 0.2s' }}>-</button>
                <span className="cart-item-quantity-value" style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{item.quantity}</span>
                <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)} style={{ padding: '5px 15px', fontSize: '1.5rem', cursor: 'pointer', backgroundColor: '#ecf0f1', border: 'none', borderRadius: '6px', transition: 'background-color 0.2s' }}>+</button>
              </div>
              <div className="cart-item-total" style={{ fontSize: '1.3rem', fontWeight: 'bold', marginTop: '1rem', color: '#27ae60' }}>Subtotal: ${calculateTotalCost(item)}</div>
            </div>
            <button className="cart-item-delete" onClick={() => handleRemove(item)} style={{ padding: '12px 24px', backgroundColor: '#ff4757', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', marginLeft: 'auto', transition: 'background-color 0.2s' }}>Delete</button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '3rem', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
        <button className="continue-shopping-btn" onClick={(e) => handleContinueShopping(e)} style={{ padding: '15px 30px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', transition: 'background-color 0.2s' }}>Continue Shopping</button>
        <button className="checkout-btn" onClick={(e) => handleCheckoutShopping(e)} style={{ padding: '15px 30px', backgroundColor: '#2c3e50', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', transition: 'background-color 0.2s' }}>Checkout</button>
      </div>
    </div>
  );
};

export default CartItem;
