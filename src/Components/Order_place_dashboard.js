
import React, { useState, useEffect } from "react";
import "./App.css";
import { Link } from "react-router";
import axios from "axios";

function Order_place_dashboard() {

  const [search, setSearch] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [loading, setLoading] = useState(false);

  const [customer, setCustomer] = useState({
    customerName: "",
    email: "",
    contactNumber: "",
    address: "",
    city: "",
    paymentMethod: "Cash on Delivery",
    notes: ""
  });

  // GET MEDICINES FROM DATABASE

  useEffect(() => {
    axios.get("http://localhost:3050/view_medicien")
      .then((res) => {
        setMedicines(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("Medicines load nahi ho sakin");
      });
  }, []);

  // SEARCH FILTER

  const filteredMedicines = medicines.filter((medicine) =>
    (medicine.name || "").toLowerCase().includes(search.toLowerCase())
  );

  // BUY BUTTON

  const handleBuy = (medicine) => {

    const quantity = Number(quantities[medicine._id] || 1);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      alert("Please enter valid quantity");
      return;
    }

    setSelectedMedicine({
      ...medicine,
      quantity: quantity
    });

  };

  // PLACE ORDER API

  const handlePlaceOrder = async (e) => {

    e.preventDefault();

    if (!selectedMedicine) {
      alert("Please select a medicine");
      return;
    }

    const orderData = {
      customerName: customer.customerName,
      email: customer.email,
      contactNumber: customer.contactNumber,
      medicineName: selectedMedicine.name,
      quantity: selectedMedicine.quantity,
      price: Number(selectedMedicine.price),
      address: customer.address,
      city: customer.city,
      paymentMethod: customer.paymentMethod,
      notes: customer.notes
    };

    try {

      setLoading(true);

      const res = await axios.post(
        "http://localhost:3050/place_order",
        orderData
      );

      alert(res.data.message || "Your Order Placed Successfully");

      setSelectedMedicine(null);

      setCustomer({
        customerName: "",
        email: "",
        contactNumber: "",
        address: "",
        city: "",
        paymentMethod: "Cash on Delivery",
        notes: ""
      });

      setQuantities({});

    } catch (err) {

      console.log(err.response?.data || err.message);

      alert(
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.message || "Order place nahi hua"
      );

    } finally {
      setLoading(false);
    }

  };

  return (

    <div className="client-dashboard">

      {/* SIDEBAR */}

      <aside className="client-sidebar">

        <div className="client-logo">
          <div className="logo-icon">
            💊<span>+</span>
          </div>

          <h2>MedCare</h2>
          <p>Pharmacy</p>
        </div>

        <nav className="client-nav">

          <Link to="/orderplacedashboard" className="nav-link active">
            <span>🛒</span>
            Place Order
          </Link>

          <Link to="/complaindashboard" className="nav-link">
            <span>✏️</span>
            Register Complain
          </Link>

          <Link to="/viewreply" className="nav-link">
            <span>💬</span>
            View Reply on <br /> Complain
          </Link>

        </nav>

        <div className="sidebar-promo">
          <div className="promo-bag">🛍️</div>
          <h3>Healthy Life</h3>
          <h3>Our Priority</h3>
          <span>✚</span>
        </div>

        <a href="/login" className="logout-link">
          <span>⇥</span>
          Logout
        </a>

      </aside>

      {/* MAIN CONTENT */}

      <main className="client-main">

        {/* HEADER */}

        <header className="client-header">

          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search medicines..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="header-right">

            <div className="notification">
              🔔
              <span>3</span>
            </div>

            <div className="user-profile">
              <div className="user-avatar">U</div>
              <span>User</span>
              <span>⌄</span>
            </div>

          </div>

        </header>

        {/* WELCOME BANNER */}

        <section className="welcome-section">

          <div className="welcome-text">
            <h1>Welcome Back, User!</h1>

            <p>
              Find your medicines and place your order easily.
            </p>

            <div className="welcome-line"></div>
          </div>

          <div className="health-banner">

            <div className="health-banner-text">

              <h2>
                Your Health
                <br />
                <span>Our Priority</span>
              </h2>

              <p>Better Care. Healthier Tomorrow.</p>

              <a href="#products">
                Shop Now <span>➜</span>
              </a>

            </div>

            <div className="health-image">
              💊 🧴 🌿
            </div>

          </div>

        </section>

        {/* AVAILABLE MEDICINES */}

        <section className="dashboard-content">

          <div className="orders-card">

            <div className="section-heading">

              <h2>
                <span>💊</span>
                Available Medicines
              </h2>

              <span>{filteredMedicines.length} Products</span>

            </div>

            <div className="orders-table-wrapper" id="products">

              <table className="table align-middle">

                <thead>
                  <tr>
                    <th>Medicine</th>
                    <th>Price</th>
                    <th>Description</th>
                    <th>Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredMedicines.length > 0 ? (

                    filteredMedicines.map((medicine) => (

                      <tr key={medicine._id}>

                        <td>
                          <strong>{medicine.name}</strong>
                        </td>

                        <td>
                          Rs. {medicine.price}
                        </td>

                        <td>
                          {medicine.description || "No description"}
                        </td>

                        <td>

                          <input
                            type="number"
                            min="1"
                            value={quantities[medicine._id] || 1}
                            onChange={(e) =>
                              setQuantities({
                                ...quantities,
                                [medicine._id]: e.target.value
                              })
                            }
                            style={{ width: "65px" }}
                          />

                        </td>

                        <td>

                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => handleBuy(medicine)}
                          >
                            Buy
                          </button>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="5" style={{ textAlign: "center" }}>
                        No medicines available!
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </section>

        {/* CUSTOMER DETAILS FORM */}

        {selectedMedicine && (

          <section
            className="orders-card"
            style={{ marginTop: "25px", padding: "25px" }}
          >

            <h2>Complete Your Order</h2>

            <hr />

            <h4>Selected Medicine</h4>

            <p>
              Medicine: <strong>{selectedMedicine.name}</strong>
            </p>

            <p>
              Price: Rs. {selectedMedicine.price}
            </p>

            <p>
              Quantity: {selectedMedicine.quantity}
            </p>

            <h4>
              Total Amount: Rs. {
                Number(selectedMedicine.price) * selectedMedicine.quantity
              }
            </h4>

            <hr />

            <form onSubmit={handlePlaceOrder}>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Customer Name</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    required
                    value={customer.customerName}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        customerName: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email</label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    required
                    value={customer.email}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        email: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Contact Number</label>

                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter contact number"
                    required
                    value={customer.contactNumber}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        contactNumber: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>City</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter city"
                    required
                    value={customer.city}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        city: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-12 mb-3">
                  <label>Complete Address</label>

                  <textarea
                    className="form-control"
                    placeholder="Enter complete address"
                    required
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        address: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Payment Method</label>

                  <select
                    className="form-control"
                    value={customer.paymentMethod}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        paymentMethod: e.target.value
                      })
                    }
                  >
                    <option value="Cash on Delivery">
                      Cash on Delivery
                    </option>

                    <option value="Online Payment">
                      Online Payment
                    </option>
                  </select>
                </div>

                <div className="col-12 mb-3">
                  <label>Notes (Optional)</label>

                  <textarea
                    className="form-control"
                    placeholder="Any special instructions?"
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        notes: e.target.value
                      })
                    }
                  />
                </div>

              </div>

              <button
                type="submit"
                className="btn btn-success"
                disabled={loading}
              >
                {loading ? "Placing Order..." : "Confirm Order"}
              </button>

              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => setSelectedMedicine(null)}
                disabled={loading}
              >
                Cancel
              </button>

            </form>

          </section>

        )}

        {/* BOTTOM BANNER */}

        <section className="bottom-banner">

          <div className="shield-icon">
            🛡️
          </div>

          <div className="bottom-banner-text">

            <h2>
              Trusted Pharmacy for a Healthier Life
            </h2>

            <p>
              Quality Medicines
              <span>|</span>
              Affordable Prices
              <span>|</span>
              Fast & Reliable Service
            </p>

          </div>

          <div className="bottom-medicine">
            💊 🧴 🌿
          </div>

        </section>

      </main>

    </div>
  );
}

export default Order_place_dashboard;
