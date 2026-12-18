import React from "react";
import "./App.css";
import { Link } from "react-router";

function Doctordashboard() {
  const stats = [
    {
      title: "Total Sales",
      value: "Rs. 125,750",
      growth: "12%",
      icon: "🛒",
      color: "blue"
    },
    {
      title: "Total Orders",
      value: "1,248",
      growth: "8%",
      icon: "📦",
      color: "green"
    },
    {
      title: "Total Customers",
      value: "856",
      growth: "10%",
      icon: "👥",
      color: "purple"
    },
    {
      title: "Total Products",
      value: "520",
      growth: "5%",
      icon: "💊",
      color: "orange"
    }
  ];

  const orders = [
    {
      name: "Paracetamol Tablet",
      qty: "Qty: 2 x 10",
      status: "Delivered",
      date: "Jun 25, 2025",
      image: "💊"
    },
    {
      name: "Cough Syrup",
      qty: "Qty: 1 x 1",
      status: "Pending",
      date: "Jun 25, 2025",
      image: "🧴"
    },
    {
      name: "Vitamin C",
      qty: "Qty: 1 x 1",
      status: "Delivered",
      date: "Jun 24, 2025",
      image: "💊"
    },
    {
      name: "Amoxicillin Capsule",
      qty: "Qty: 2 x 10",
      status: "Processing",
      date: "Jun 24, 2025",
      image: "💊"
    }
  ];

  const products = [
    {
      name: "Paracetamol Tablet",
      sold: "2,580",
      image: "💊",
      progress: "80%"
    },
    {
      name: "Vitamin C",
      sold: "1,950",
      image: "🧴",
      progress: "70%"
    },
    {
      name: "Amoxicillin Capsule",
      sold: "1,720",
      image: "💊",
      progress: "65%"
    }
  ];

  const menu = [
    ["🏠", "Dashboard"],
    ["⬡", "Products"],
    ["🛒", "Orders"],
    ["👥", "Customers"],
    ["▣", "Inventory"],
    ["♧", "Suppliers"],
    ["📊", "Reports"],
    ["⚙", "Settings"]
  ];

  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">💊<span>+</span></div>
          <h1>MedCare</h1>
          <p>Pharmacy</p>
        </div>
 <nav className="medicine-nav">

          <Link to="/addmediciendashboard" className="medicine-nav-link active">
            <span>⊕</span>
            Add Medicines
          </Link>

          <Link to="/viewmediciendashboard" className="medicine-nav-link">
            <span>💊</span>
            View Medicines
          </Link>

          <Link to="/viewordersdashboard" className="medicine-nav-link">
            <span>🛒</span>
            View Orders
          </Link>

          <Link to="/viewcomplaindashboard" className="medicine-nav-link">
            <span>💬</span>
            View Complaints
          </Link>

        </nav>
        <Link to="/login" className="logout">
          ↪ &nbsp; Logout
        </Link>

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
            <span className="notification">♧<sup>3</sup></span>

            <div className="admin-profile">
              <div className="admin-avatar">A</div>
              <strong>Admin</strong>
              <span>⌄</span>
            </div>
          </div>

        </header>

        {/* WELCOME AND BANNER */}

        <section className="welcome-section">

          <div className="welcome-heading">
            <h1>Welcome Back, Doctor!</h1>
            <p>Here's what's happening in your pharmacy today.</p>
            <div className="blue-line"></div>
          </div>

         

        </section>

        {/* STATS */}

        <section className="stats-grid">

          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>

              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>

              <div className="stat-info">
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>↑ {stat.growth}</span>
              </div>

              <div className="mini-chart">〰</div>

            </div>
          ))}

        </section>

        {/* SALES AND RECENT ORDERS */}

        <section className="middle-grid">

          {/* SALES OVERVIEW */}

          <div className="panel sales-panel">

            <div className="panel-heading">
              <h3>📊 &nbsp; Sales Overview</h3>

              <select>
                <option>Last 6 Months</option>
                <option>Last 12 Months</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="sales-chart">

              <div className="chart-labels">
                <span>100k</span>
                <span>75k</span>
                <span>50k</span>
                <span>25k</span>
                <span>0k</span>
              </div>

              <div className="chart-area">
                <svg viewBox="0 0 650 190" preserveAspectRatio="none">

                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1680ff" stopOpacity=".35"/>
                      <stop offset="100%" stopColor="#1680ff" stopOpacity=".02"/>
                    </linearGradient>
                  </defs>

                  {[10, 52, 94, 136, 178].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="650"
                      y2={y}
                      stroke="#dce6f8"
                      strokeDasharray="3 3"
                    />
                  ))}

                  <path
                    d="M0 130 C55 120 85 90 130 95 S220 120 260 110 S340 55 390 55 S470 30 520 65 S600 75 650 55 L650 178 L0 178 Z"
                    fill="url(#chartFill)"
                  />

                  <path
                    d="M0 130 C55 120 85 90 130 95 S220 120 260 110 S340 55 390 55 S470 30 520 65 S600 75 650 55"
                    fill="none"
                    stroke="#0875ff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {[
                    [0,130],[130,95],[260,110],
                    [390,55],[490,53],[520,65],[650,55]
                  ].map(([x,y], i) => (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="5"
                      fill="#0875ff"
                      stroke="white"
                      strokeWidth="2"
                    />
                  ))}

                </svg>

                <div className="chart-months">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>

              </div>

            </div>

          </div>

          {/* RECENT ORDERS */}

          <div className="panel orders-panel">

            <div className="panel-heading">
              <h3>🛒 &nbsp; Recent Orders</h3>
              <a href="#">View All →</a>
            </div>

            <div className="orders-list">

              {orders.map((order, index) => (
                <div className="order-row" key={index}>

                  <div className="order-image">
                    {order.image}
                  </div>

                  <div className="order-name">
                    <strong>{order.name}</strong>
                    <small>{order.qty}</small>
                  </div>

                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>

                  <small className="order-date">
                    {order.date}
                  </small>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* BOTTOM SECTION */}

        <section className="bottom-grid">

          {/* INVENTORY */}

          <div className="panel inventory-panel">

            <div className="panel-heading">
              <h3>📦 &nbsp; Inventory Status</h3>
              <a href="#">View Details →</a>
            </div>

            <div className="inventory-content">

              <div className="donut-chart">
                <div>
                  <h2>78%</h2>
                </div>
              </div>

              <div className="inventory-legend">

                <p>
                  <span className="dot green-dot"></span>
                  In Stock <strong>404</strong>
                </p>

                <p>
                  <span className="dot orange-dot"></span>
                  Low Stock <strong>68</strong>
                </p>

                <p>
                  <span className="dot red-dot"></span>
                  Out of Stock <strong>48</strong>
                </p>

              </div>

            </div>

          </div>

          {/* TOP PRODUCTS */}

          <div className="panel products-panel">

            <div className="panel-heading">
              <h3>🏆 &nbsp; Top Selling Products</h3>
              <a href="#">View All →</a>
            </div>

            <div className="top-products">

              {products.map((product, index) => (
                <div className="top-product" key={index}>

                  <div className="product-image">
                    {product.image}
                  </div>

                  <strong>{product.name}</strong>

                  <p>
                    <b>{product.sold}</b> Sold
                  </p>

                  <div className="progress-bar">
                    <div style={{ width: product.progress }}></div>
                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* PROMO BANNER */}

          <div className="trusted-banner">

            <div className="trusted-content">
              <h2>✚ Trusted Pharmacy</h2>
              <h3>for a Healthier Life</h3>

              <p>✓ Quality Medicines</p>
              <p>✓ Affordable Prices</p>
              <p>✓ Fast & Reliable Service</p>

              <button>Learn More →</button>
            </div>

            <div className="trusted-image">💊 🌿</div>

          </div>

        </section>

      </main>

    </div>
  );
}



export default Doctordashboard;