
import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import "./App.css";

function View_medicien_dashboard() {

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [editMedicine, setEditMedicine] = useState(null);

  const medicinesPerPage = 5;

  // GET MEDICINES FROM DATABASE

  const getMedicines = () => {
    axios.get("http://localhost:3050/view_medicien")
      .then((res) => {
        setMedicines(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("Medicines load nahi ho sakin");
      });
  };

  useEffect(() => {
    getMedicines();
  }, []);

  // SEARCH MEDICINES

  const filteredMedicines = medicines.filter((medicine) =>
    (medicine.name || "").toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION

  const totalPages = Math.ceil(
    filteredMedicines.length / medicinesPerPage
  );

  const startIndex = (currentPage - 1) * medicinesPerPage;

  const currentMedicines = filteredMedicines.slice(
    startIndex,
    startIndex + medicinesPerPage
  );

  // SUMMARY

  const totalMedicines = medicines.length;

  const inStock = medicines.filter(
    (medicine) => Number(medicine.stock) > 10
  ).length;

  const lowStock = medicines.filter(
    (medicine) => Number(medicine.stock) <= 10
  ).length;

  // DELETE MEDICINE (FRONTEND ONLY)

  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (confirmDelete) {

      setMedicines(
        medicines.filter((medicine) => medicine._id !== id)
      );

      setSelectedMedicine(null);

      alert("Medicine removed from this page!");

      setCurrentPage(1);
    }
  };

  // VIEW MEDICINE

  const handleView = (medicine) => {
    setSelectedMedicine(medicine);
  };

  // EDIT MEDICINE

  const handleEdit = (medicine) => {
    setEditMedicine({ ...medicine });
  };

  // UPDATE MEDICINE (FRONTEND ONLY)

  const handleUpdate = (e) => {

    e.preventDefault();

    if (
      !editMedicine.name.trim() ||
      Number(editMedicine.price) <= 0
    ) {
      alert("Please enter valid medicine details!");
      return;
    }

    setMedicines(
      medicines.map((medicine) =>
        medicine._id === editMedicine._id
          ? editMedicine
          : medicine
      )
    );

    setEditMedicine(null);

    alert("Medicine updated on this page!");
  };

  return (

    <div className="view-medicine-dashboard">

      {/* SIDEBAR */}

      <aside className="view-medicine-sidebar">

        <div className="view-medicine-logo">

          <div className="view-logo-icon">
            💊<span>+</span>
          </div>

          <h2>MedCare</h2>
          <p>Pharmacy</p>

        </div>

        {/* NAVIGATION */}

        <nav className="medicine-nav">

          <Link to="/addmediciendashboard" className="medicine-nav-link">
            <span>⊕</span>
            Add Medicines
          </Link>

          <Link to="/viewmediciendashboard" className="medicine-nav-link active">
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

        {/* SIDEBAR PROMO */}

        <div className="view-medicine-promo">

          <div className="view-promo-image">
            💊 🧴
          </div>

          <h3>Better Care</h3>
          <p>Healthier Tomorrow</p>

        </div>

        {/* LOGOUT */}

        <a href="/login" className="view-medicine-logout">
          <span>⇥</span>
          Logout
        </a>

      </aside>

      {/* MAIN CONTENT */}

      <main className="view-medicine-main">

        {/* HEADER */}

        <header className="view-medicine-header">

          <div className="view-top-search">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search medicines..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

          </div>

          <div className="view-header-right">

            <div className="view-notification">
              🔔
              <span>3</span>
            </div>

            <div className="view-user">

              <div className="view-avatar">D</div>

              <span>Doctor</span>
              <span>⌄</span>

            </div>

          </div>

        </header>

        {/* HERO BANNER */}

        <section className="view-medicine-hero">

          <div className="view-hero-icon">
            💊
          </div>

          <div className="view-hero-text">

            <h1>View Medicines</h1>

            <p>
              Browse and manage all medicines in stock.
            </p>

            <div className="view-hero-line"></div>

          </div>

          <div className="view-hero-right">

            <h2>
              Healthy Community
              <br />
              <span>Our Mission</span>
            </h2>

            <p>Quality Medicines. Better Health.</p>

            <div className="view-hero-pills">
              💊 🧴 🌿
            </div>

          </div>

        </section>

        {/* MEDICINES CONTENT */}

        <section className="view-medicine-content">

          {/* MEDICINES TABLE */}

          <div className="view-medicine-table-card">

            <div className="view-table-heading">

              <h2>
                <span>💊</span>
                <u>Medicines List</u>
              </h2>

              <div className="view-table-controls">

                <div className="view-table-search">

                  <span>⌕</span>

                  <input
                    type="text"
                    placeholder="Search medicine..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />

                </div>

              </div>

            </div>

            {/* TABLE */}

            <div className="view-table-wrapper">

              <table className="view-medicine-table">

                <thead>

                  <tr>
                    <th>#</th>
                    <th>Medicine Name</th>
                    <th>Price (Rs.)</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>

                </thead>

                <tbody>

                  {currentMedicines.length > 0 ? (

                    currentMedicines.map((medicine, index) => (

                      <tr key={medicine._id}>

                        <td>
                          {startIndex + index + 1}
                        </td>

                        <td className="view-medicine-name">
                          {medicine.name}
                        </td>

                        <td>
                          Rs. {medicine.price}
                        </td>

                        <td>
                          {medicine.description || "No description"}
                        </td>

                        <td>

                          <div className="view-action-buttons">

                            <button
                              className="view-btn"
                              onClick={() => handleView(medicine)}
                            >
                              ◉ View
                            </button>


                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="5" className="view-no-data">
                        No medicines found!
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

            {/* PAGINATION */}

            <div className="view-pagination">

              <p>
                Showing{" "}
                {filteredMedicines.length === 0 ? 0 : startIndex + 1}
                {" "}to{" "}
                {Math.min(
                  startIndex + medicinesPerPage,
                  filteredMedicines.length
                )}
                {" "}of {filteredMedicines.length} medicines
              </p>

              <div className="view-pagination-buttons">

                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>

                <button className="view-page-number">
                  {currentPage}
                </button>

                <button
                  disabled={
                    currentPage >= totalPages || totalPages === 0
                  }
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>

              </div>

            </div>

          </div>

          {/* MEDICINE SUMMARY */}

          <aside className="view-medicine-summary">

            <div className="summary-heading">

              <span>📊</span>

              <h2>
                Medicine
                <br />
                Summary
              </h2>

            </div>

            <div className="summary-total">

              <h1>{totalMedicines}</h1>

              <p>Total Medicines</p>

            </div>

            <div className="summary-divider"></div>

            

            <div className="summary-medicine-image">
              💊 🧴 🌿
            </div>

          </aside>

        </section>

        {/* BOTTOM BANNER */}

        <section className="view-bottom-banner">

          <div className="view-bottom-shield">
            ✓
          </div>

          <div>

            <h2>Trusted Pharmacy for a Healthier Life</h2>

            <p>
              Quality Medicines &nbsp; | &nbsp;
              Affordable Prices &nbsp; | &nbsp;
              Fast & Reliable Service
            </p>

          </div>

          <div className="view-bottom-pills">
            💊 🌿 💊
          </div>

        </section>

        {/* VIEW DETAILS MODAL */}

        {selectedMedicine && (

          <div className="view-modal-overlay">

            <div className="view-modal">

              <button
                className="view-modal-close"
                onClick={() => setSelectedMedicine(null)}
              >
                ×
              </button>

              <h2>Medicine Details</h2>

              <h3>{selectedMedicine.name}</h3>

              <p>
                <strong>Price:</strong>{" "}
                Rs. {selectedMedicine.price}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {selectedMedicine.description || "No description available."}
              </p>

              <button
                className="modal-done-btn"
                onClick={() => setSelectedMedicine(null)}
              >
                Close
              </button>

            </div>

          </div>

        )}

        {/* EDIT MODAL */}

        {editMedicine && (

          <div className="view-modal-overlay">

            <div className="view-modal edit-modal">

              <button
                className="view-modal-close"
                onClick={() => setEditMedicine(null)}
              >
                ×
              </button>

              <h2>Edit Medicine</h2>

              <form onSubmit={handleUpdate}>

                <label>Medicine Name</label>

                <input
                  type="text"
                  value={editMedicine.name || ""}
                  onChange={(e) =>
                    setEditMedicine({
                      ...editMedicine,
                      name: e.target.value
                    })
                  }
                  required
                />

                <label>Price (Rs.)</label>

                <input
                  type="number"
                  min="0.01"
                  value={editMedicine.price || ""}
                  onChange={(e) =>
                    setEditMedicine({
                      ...editMedicine,
                      price: e.target.value
                    })
                  }
                  required
                />

                <label>Description</label>

                <textarea
                  value={editMedicine.description || ""}
                  onChange={(e) =>
                    setEditMedicine({
                      ...editMedicine,
                      description: e.target.value
                    })
                  }
                />

                <button type="submit" className="modal-done-btn">
                  Update Medicine
                </button>

              </form>

            </div>

          </div>

        )}

      </main>

    </div>

  );

}

export default View_medicien_dashboard;
