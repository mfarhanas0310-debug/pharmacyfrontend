
import React, { useState, useEffect } from "react";
import "./App.css";
import { Link } from "react-router";
import axios from "axios";

function View_orders_dashboard() {

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // FORMAT DATABASE ORDERS

  const formatOrders = (data) => {

    if (!Array.isArray(data)) {
      return [];
    }

    return data.map((item) => {

      let orderDate = "N/A";

      if (item.createdAt) {
        orderDate = new Date(item.createdAt).toLocaleDateString(
          "en-US",
          {
            month: "short",
            day: "2-digit",
            year: "numeric"
          }
        );
      } else if (item._id) {
        orderDate = new Date(
          parseInt(item._id.substring(0, 8), 16) * 1000
        ).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric"
        });
      }

      const quantity = Number(item.quantity) || 0;
      const price = Number(item.price) || 0;

      return {
        id: item._id,
        name: item.customerName || "N/A",
        contact: item.contactNumber || "N/A",
        email: item.email || "N/A",
        products: `${item.medicineName || "N/A"} (${quantity})`,
        medicineName: item.medicineName || "N/A",
        quantity: quantity,
        price: price,
        amount: Number(item.totalPrice) || (price * quantity),
        date: orderDate,
        status: item.status || item.orderStatus || "Pending",
        address: item.address || "N/A",
        city: item.city || "N/A",
        paymentMethod: item.paymentMethod || "N/A",
        notes: item.notes || ""
      };

    });

  };

  // GET ORDERS FROM DATABASE

  const getOrders = async () => {

    try {

      setLoading(true);

      const res = await axios.get(
        "http://localhost:3050/view_orders"
      );

      const formattedOrders = formatOrders(res.data);

      setOrders(formattedOrders);

    } catch (err) {

      console.log(
        "GET ORDERS ERROR:",
        err.response?.data || err.message
      );

      alert(
        err.response?.data?.message ||
        "Orders load nahi ho sakay!"
      );

    } finally {

      setLoading(false);

    }

  };

  // LOAD ORDERS WHEN PAGE OPENS

  useEffect(() => {
    getOrders();
  }, []);

  // SEARCH AND FILTER

  const filteredOrders = orders.filter((order) => {

    const matchesSearch =
      order.name.toLowerCase().includes(search.toLowerCase()) ||
      order.contact.toLowerCase().includes(search.toLowerCase()) ||
      order.products.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All Status" || order.status === status;

    return matchesSearch && matchesStatus;

  });

  // STATISTICS

  const delivered = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  const pending = orders.filter(
    (o) => o.status === "Pending"
  ).length;

  const processing = orders.filter(
    (o) => o.status === "Processing"
  ).length;

  return (

    <div className="orders-dashboard">

      {/* SIDEBAR */}

      <aside className="orders-sidebar">

        <div className="orders-logo">

          <div className="orders-logo-icon">
            💊<span>✚</span>
          </div>

          <h2>MedCare</h2>
          <p>Pharmacy</p>

        </div>

        <nav className="medicine-nav">

          <Link
            to="/addmediciendashboard"
            className="medicine-nav-link"
          >
            <span>⊕</span>
            Add Medicines
          </Link>

          <Link
            to="/viewmediciendashboard"
            className="medicine-nav-link"
          >
            <span>💊</span>
            View Medicines
          </Link>

          <Link
            to="/viewordersdashboard"
            className="medicine-nav-link active"
          >
            <span>🛒</span>
            View Orders
          </Link>

          <Link
            to="/viewcomplaindashboard"
            className="medicine-nav-link"
          >
            <span>💬</span>
            View Complaints
          </Link>

        </nav>

        <div className="orders-promo">
          <div>🧴💊</div>
          <h3>Better Care</h3>
          <p>Healthier Tomorrow</p>
        </div>

        <a href="/" className="orders-logout">
          ⇥ &nbsp; Logout
        </a>

      </aside>

      {/* MAIN CONTENT */}

      <main className="orders-main">

        {/* HEADER */}

        <header className="orders-header">

          <div className="orders-search-top">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search orders, customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="orders-header-right">

            <div className="orders-bell">
              🔔
              <span>3</span>
            </div>

            <div className="orders-user">
              <div>D</div>
              Doctor
              <span>⌄</span>
            </div>

          </div>

        </header>

        {/* HERO BANNER */}

        <section className="orders-hero">

          <div className="orders-hero-icon">
            🛒
          </div>

          <div className="orders-hero-title">

            <h1>View Orders</h1>

            <p>
              Check all customer orders and their details.
            </p>

            <div className="orders-hero-line"></div>

          </div>

          <div className="orders-hero-right">

            <h2>
              Healthy Community
              <br />
              <span>Our Mission</span>
            </h2>

            <p>Quality Medicines. Better Health.</p>

            <div className="orders-hero-medicine">
              🧺💊🧴
            </div>

          </div>

        </section>

        {/* STATISTICS */}

        <section className="orders-stats">

          <div className="order-stat-card">

            <div className="order-stat-icon blue">🛒</div>

            <div className="order-stat-info">
              <p>Total Orders</p>
              <h2>{orders.length.toLocaleString()}</h2>
              <span>Database Orders</span>
            </div>

            <div className="order-stat-chart blue-chart">
              〰
            </div>

          </div>

          <div className="order-stat-card">

            <div className="order-stat-icon green">✓</div>

            <div className="order-stat-info">
              <p>Delivered Orders</p>
              <h2>{delivered}</h2>
              <span>Delivered</span>
            </div>

            <div className="order-stat-chart green-chart">
              〰
            </div>

          </div>

          <div className="order-stat-card">

            <div className="order-stat-icon orange">◷</div>

            <div className="order-stat-info">
              <p>Pending Orders</p>
              <h2>{pending}</h2>
              <span>Waiting</span>
            </div>

            <div className="order-stat-chart orange-chart">
              〰
            </div>

          </div>

          <div className="order-stat-card">

            <div className="order-stat-icon purple">▣</div>

            <div className="order-stat-info">
              <p>Processing Orders</p>
              <h2>{processing}</h2>
              <span>In Progress</span>
            </div>

            <div className="order-stat-chart purple-chart">
              〰
            </div>

          </div>

        </section>

        {/* ALL ORDERS TABLE */}

        <section className="orders-table-card">

          <div className="orders-table-heading">

            <h2>
              <span>▤</span>
              All Orders
            </h2>

            <div className="orders-table-controls">

              <div className="orders-table-search">

                <span>⌕</span>

                <input
                  type="text"
                  placeholder="Search orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >

                <option>All Status</option>
                <option>Delivered</option>
                <option>Pending</option>
                <option>Processing</option>
                <option>Cancelled</option>

              </select>

            </div>

          </div>

          <div className="orders-table-wrapper">

            <table className="orders-table">

              <thead>

                <tr>
                  <th>#</th>
                  <th>Customer Name</th>
                  <th>Contact</th>
                  <th>Products</th>
                  <th>Total Amount</th>
                  <th>Order Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="8" className="orders-empty">
                      Loading orders...
                    </td>
                  </tr>

                ) : filteredOrders.length > 0 ? (

                  filteredOrders.map((order, index) => (

                    <tr key={order.id}>

                      <td>{index + 1}</td>

                      <td className="order-customer">
                        {order.name}
                      </td>

                      <td>{order.contact}</td>

                      <td className="order-products">
                        {order.products}
                      </td>

                      <td>
                        <strong>Rs. {order.amount}</strong>
                      </td>

                      <td>{order.date}</td>

                      <td>

                        <span
                          className={`order-status ${order.status.toLowerCase()}`}
                        >
                          {order.status}
                        </span>

                      </td>

                      <td>

                        <button
                          type="button"
                          className="order-view-btn"
                          onClick={() => setSelectedOrder(order)}
                        >
                          ◉ &nbsp; View
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="8" className="orders-empty">
                      No orders found!
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          {/* PAGINATION */}

          <div className="orders-pagination">

            <p>
              Showing {filteredOrders.length > 0 ? 1 : 0}
              {" "}to {filteredOrders.length}
              {" "}of {filteredOrders.length} orders
            </p>

            <div>
              <button disabled>Previous</button>
              <button className="orders-page-active">1</button>
              <button disabled>Next</button>
            </div>

          </div>

        </section>

        {/* BOTTOM BANNER */}

        <section className="orders-bottom-banner">

          <div className="orders-shield">✓</div>

          <div>
            <h2>Trusted Pharmacy for a Healthier Life</h2>

            <p>
              Quality Medicines &nbsp; | &nbsp;
              Affordable Prices &nbsp; | &nbsp;
              Fast & Reliable Service
            </p>
          </div>

          <div className="orders-bottom-medicine">
            🌿 💊 🧴
          </div>

        </section>

      </main>

      {/* VIEW ORDER POPUP */}

      {selectedOrder && (

        <div
          className="orders-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >

          <div
            className="orders-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="orders-modal-close"
              onClick={() => setSelectedOrder(null)}
            >
              ×
            </button>

            <h2>Order Details</h2>

            <div className="orders-modal-icon">
              🛒
            </div>

            <h3>Order #{selectedOrder.id}</h3>

            <div className="orders-modal-details">

              <p>
                <strong>Customer Name: </strong>
                {selectedOrder.name}
              </p>

              <p>
                <strong>Contact Number: </strong>
                {selectedOrder.contact}
              </p>

              <p>
                <strong>Email: </strong>
                {selectedOrder.email}
              </p>

              <p>
                <strong>Medicine: </strong>
                {selectedOrder.medicineName}
              </p>

              <p>
                <strong>Quantity: </strong>
                {selectedOrder.quantity}
              </p>

              <p>
                <strong>Price: </strong>
                Rs. {selectedOrder.price}
              </p>

              <p>
                <strong>Total Amount: </strong>
                Rs. {selectedOrder.amount}
              </p>

              <p>
                <strong>Address: </strong>
                {selectedOrder.address}
              </p>

              <p>
                <strong>City: </strong>
                {selectedOrder.city}
              </p>

              <p>
                <strong>Payment Method: </strong>
                {selectedOrder.paymentMethod}
              </p>

              <p>
                <strong>Order Date: </strong>
                {selectedOrder.date}
              </p>

              <p>
                <strong>Status: </strong>
                {selectedOrder.status}
              </p>

              {selectedOrder.notes && (
                <p>
                  <strong>Notes: </strong>
                  {selectedOrder.notes}
                </p>
              )}

            </div>

            <button
              type="button"
              className="orders-modal-done"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default View_orders_dashboard;
