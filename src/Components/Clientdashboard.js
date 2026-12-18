
import React from "react";
import { NavLink } from "react-router";
import "./App.css";


function Clientdashboard() {

  const menu = [
    ["🛒", "Place Order", "/orderplacedashboard"],
    ["📝", "Register Complain", "/complaindashboard"],
    ["💬", "View Reply on Complain", "/viewreply"]
  ];

  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            💊<span>+</span>
          </div>

          <h1>MedCare</h1>
          <p>Pharmacy</p>
        </div>

        {/* THREE MENU BUTTONS */}

        <nav className="sidebar-menu">

          {menu.map((item, index) => (
            <NavLink
              to={item[2]}
              key={index}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              <span>{item[0]}</span>
              {item[1]}
            </NavLink>
          ))}

        </nav>

        <div className="sidebar-promo">
          <div className="promo-icon">🛍️</div>
          <h3>Healthy Life</h3>
          <h3>Our Priority</h3>
        </div>

        <NavLink to="/login" className="logout">
          ↪ &nbsp; Logout
        </NavLink>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* TOPBAR */}

        <header className="topbar">

          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search products, orders..."
            />
          </div>

          <div className="topbar-right">

            <span className="notification">
              ♧<sup>3</sup>
            </span>

            <div className="admin-profile">
              <div className="admin-avatar">U</div>
              <strong>User</strong>
              <span>⌄</span>
            </div>

          </div>

        </header>

        {/* WELCOME AND BANNER */}

        <section className="welcome-section">

          <div className="welcome-heading">
            <h1>Welcome Back, User!</h1>

            <p>
              Here's what's happening in your pharmacy today.
            </p>

            <div className="blue-line"></div>
          </div>

          <div className="health-banner">

            <div>
              <h2>Your Health</h2>

              <h2 className="banner-blue">
                Our Priority
              </h2>

              <p>
                Better Care. Healthier Tomorrow.
              </p>

              <button>Shop Now →</button>
            </div>

            <div className="banner-medicine">
              💊 🌿
            </div>

          </div>

        </section>

        {/* STATS */}

        

      </main>

    </div>
  );
}

export default Clientdashboard;
