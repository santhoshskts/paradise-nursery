import React, { useState } from 'react';
import './App.css';
import AboutUs from './AboutUs';
import ProductList from './ProductList';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  if (!showProducts) {
    return (
      <div className="app-container">
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <div className="divider"></div>
            <p className="subtitle">Where Green Meets Serenity</p>
            <button className="get-started-button" onClick={() => setShowProducts(true)}>
              Get Started
            </button>
          </div>
        </div>
        <AboutUs />
      </div>
    );
  }

  return (
    <ProductList />
  );
}

export default App;
