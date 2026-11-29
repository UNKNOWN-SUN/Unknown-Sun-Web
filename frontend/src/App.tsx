
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./Home/Home";
import Products from "./Products/Products";
import Orders from "./Orders/Orders";
import OrderDetail from "./Orders/OrderDetail";
import PaymentScreen from "./Payment/Payment";

function App() {

  const openMenu = () => {
    document.querySelector(".sidebar")?.classList.add("open");
  }

  const closeMenu = () => {
    document.querySelector(".sidebar")?.classList.remove("open");
  }

  return (
    <div className="grid-container">
      <header className="header">
        <div className="brand">
          <button onClick={openMenu}>&#9776;</button>
          <a href="index.html">UNKNOWN-SUN</a>
        </div>
        <div className="header-links">
          <a href="index.html">Home</a>
          <a href="cart.html">Cart</a>
          <a href="orders.html">Orders</a>
          <a href="payment.html">Payment</a>
          <a href="signin.html">Sign In</a>
        </div>
      </header>

      <div>
        <div>

          <aside className="sidebar">
            <h3>Shopping Categories</h3>
            <button className="sidebar-close-button" onClick={closeMenu}>
              x
            </button>
            <ul>
              <li>
                <a href="index.html">Pants</a>
              </li>

              <li>
                <a href="index.html">Shirts</a>
              </li>
            </ul>
          </aside>
          <main>
            <div className="content">
              <Home />
              <ul className="products">
                <li>
                  <div className="product">
                    <img className="product-image" src="images/d1.jpg" alt="product" />
                    <div className="product-name">
                      <a href="product.html">Slim Shirt</a>
                    </div>
                    <div className="product-brand">Nike</div>
                    <div className="product-price">$60</div>
                    <div className="product-rating">4.5 Stars (10 Reviews)</div>
                  </div>
                </li>
                <li>
                  <div className="product">
                    <img className="product-image" src="images/d1.jpg" alt="product" />
                    <div className="product-name">
                      <a href="product.html">Slim Shirt</a>
                    </div>
                    <div className="product-brand">Nike</div>
                    <div className="product-price">$60</div>
                    <div className="product-rating">4.5 Stars (10 Reviews)</div>
                  </div>
                </li>
                <li>
                  <div className="product">
                    <img className="product-image" src="images/d1.jpg" alt="product" />
                    <div className="product-name">
                      <a href="product.html">Slim Shirt</a>
                    </div>
                    <div className="product-brand">Nike</div>
                    <div className="product-price">$60</div>
                    <div className="product-rating">4.5 Stars (10 Reviews)</div>
                  </div>
                </li>
              </ul>
            </div>


          </main>
          <div>
            &copy; 2026 UNKNOWN-SUN
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
