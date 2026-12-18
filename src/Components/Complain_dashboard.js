
import React, { useState, useEffect } from "react";
import "./App.css";
import { Link } from "react-router";
import axios from "axios";

function Complain_Dashboard() {

  const [complaintType, setComplaintType] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  // FORMAT COMPLAINTS

  const formatComplaints = (data) => {

    if (!Array.isArray(data)) {
      return [];
    }

    return data.map((item) => {

      const complainText = item.complain || "";

      const typeMatch = complainText.match(/Complaint Type:\s*(.*)/);
      const subjectMatch = complainText.match(/Subject:\s*(.*)/);
      const descriptionMatch = complainText.match(/Description:\s*([\s\S]*)/);

      let complaintDate = "N/A";

      if (item.createdAt) {
        complaintDate = new Date(item.createdAt).toLocaleDateString();
      } else if (item._id) {
        complaintDate = new Date(
          parseInt(item._id.substring(0, 8), 16) * 1000
        ).toLocaleDateString();
      }

      return {
        id: item._id,
        subject: subjectMatch ? subjectMatch[1] : complainText,
        type: typeMatch ? typeMatch[1] : "Other",
        description: descriptionMatch
          ? descriptionMatch[1]
          : complainText,
        status: item.complainStatus || "Pending",
        date: complaintDate,
        reply: item.reply || "",
        replyDate: item.replyDate || null
      };

    });

  };

  // GET COMPLAINTS

  const getComplaints = async () => {

    try {

      setFetching(true);

      const res = await axios.get(
        "http://localhost:3050/view_complain"
      );

      setComplaints(formatComplaints(res.data));

    } catch (err) {

      console.log("GET COMPLAINT ERROR:", err.response?.data || err.message);

      setComplaints([]);

    } finally {

      setFetching(false);

    }

  };

  useEffect(() => {
    getComplaints();
  }, []);

  // SUBMIT COMPLAINT

 
const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !customerName.trim() ||
    !contactNumber.trim() ||
    !complaintType ||
    !subject.trim() ||
    !description.trim()
  ) {
    alert("Please fill all fields!");
    return;
  }

  const complaintData = {
    customerName: customerName.trim(),
    contactNumber: contactNumber.trim(),

    complain:
      "Complaint Type: " + complaintType +
      "\nSubject: " + subject.trim() +
      "\nDescription: " + description.trim()
  };

  try {
    setLoading(true);

    const res = await axios.post(
      "http://localhost:3050/register_complain",
      complaintData
    );

    alert(
      res.data.message || "Complaint Added Successfully!"
    );

    setCustomerName("");
    setContactNumber("");
    setComplaintType("");
    setSubject("");
    setDescription("");

    await getComplaints();

  } catch (err) {
    console.log(
      "POST COMPLAINT ERROR:",
      err.response?.data || err.message
    );

    alert(
      err.response?.data?.message ||
      "Complaint submit nahi hui!"
    );

  } finally {
    setLoading(false);
  }
};

  // SEARCH

  const filteredComplaints = complaints.filter((item) =>
    item.subject.toLowerCase().includes(search.toLowerCase()) ||
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="complaint-dashboard">

      <aside className="complaint-sidebar">

        <div className="complaint-logo">

          <div className="complaint-logo-icon">
            💊 <span>+</span>
          </div>

          <h2>MedCare</h2>
          <p>Pharmacy</p>

        </div>

        <nav className="complaint-nav">

          <Link to="/orderplacedashboard" className="complaint-nav-link">
            <span>🛒</span>
            Place Order
          </Link>

          <Link to="/complaindashboard" className="complaint-nav-link active">
            <span>✏️</span>
            Register Complain
          </Link>

          <Link to="/viewreply" className="complaint-nav-link">
            <span>💬</span>
            View Reply on Complain
          </Link>

        </nav>

        <div className="complaint-sidebar-promo">
          <div>🛍️</div>
          <h3>Healthy Life</h3>
          <h3>Our Priority</h3>
        </div>

        <a href="/login" className="complaint-logout">
          <span>⇥</span>
          Logout
        </a>

      </aside>

      <main className="complaint-main">

        <section className="complaint-welcome">

          <div className="complaint-welcome-text">

            <h1>Register Complaint</h1>

            <p>
              We are here to help! Please share your issue with us.
            </p>

            <div className="complaint-title-line"></div>

          </div>

          <div className="complaint-hero-banner">

            <div className="feedback-message">
              <h2>
                Your Feedback
                <br />
                <span>Matters!</span>
              </h2>
            </div>

            <div className="doctor-image">
              👩🏻‍⚕️
            </div>

            <div className="hero-shield">
              🛡️
            </div>

          </div>

        </section>

        <section className="complaint-content">

          <div className="complaint-form-card">

            <div className="complaint-card-heading">
              <h2>
                <span>🖊️</span>
                Complaint Form
              </h2>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="complaint-input-group">

                <label>Complaint Type</label>

                <select
                  value={complaintType}
                  onChange={(e) => setComplaintType(e.target.value)}
                  required
                >
                  <option value="">Select Complaint Type</option>
                  <option value="Delivery">Delivery</option>
                  <option value="Product">Product</option>
                  <option value="Payment">Payment</option>
                  <option value="Staff">Staff</option>
                  <option value="Other">Other</option>
                </select>

              </div>

              <div className="complaint-input-group">

                <label>Subject</label>

                <input
                  type="text"
                  placeholder="Enter subject..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />

              </div>

{/* CUSTOMER NAME */}

<div className="complaint-input-group">

  <label>Customer Name</label>

  <input
    type="text"
    placeholder="Enter your full name..."
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
    required
  />

</div>

{/* CONTACT NUMBER */}

<div className="complaint-input-group">

  <label>Contact Number</label>

  <input
    type="tel"
    placeholder="Enter your contact number..."
    value={contactNumber}
    onChange={(e) => setContactNumber(e.target.value)}
    required
  />

</div>

              <div className="complaint-input-group">

                <label>Description</label>

                <textarea
                  placeholder="Describe your complaint in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  required
                />

              </div>

              <button
                type="submit"
                className="submit-complaint"
                disabled={loading}
              >
                <span>➤</span>
                {loading ? "Submitting..." : "Submit Complaint"}
              </button>

            </form>

          </div>

          <div className="your-complaints-card">

            <div className="complaint-card-heading">

              <h2>
                <span>📋</span>
                Your Complaints
              </h2>

              <button
                type="button"
                className="complaint-view-all"
                onClick={() => setSearch("")}
              >
                View All →
              </button>

            </div>

            <div style={{ padding: "10px 15px" }}>

              <input
                type="text"
                placeholder="Search complaints..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-control"
              />

            </div>

            <div className="complaint-table-wrapper">

              <table className="complaint-table">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Subject</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {fetching ? (

                    <tr>
                      <td colSpan="6" className="empty-complaints">
                        Loading complaints...
                      </td>
                    </tr>

                  ) : filteredComplaints.length > 0 ? (

                    filteredComplaints.map((item, index) => (

                      <tr key={item.id}>

                        <td>{index + 1}</td>
                        <td>{item.subject}</td>
                        <td>{item.type}</td>

                        <td>
                          <span
                            className={`complaint-status ${
                              item.status === "Pending"
                                ? "status-pending"
                                : item.status === "Resolved"
                                ? "status-resolved"
                                : "status-progress"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td>{item.date}</td>

                        <td>
                          <button
                            type="button"
                            className="complaint-eye-button"
                            onClick={() => setSelectedComplaint(item)}
                            title="View Complaint"
                          >
                            👁
                          </button>
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="6" className="empty-complaints">
                        No complaints found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

            {selectedComplaint && (

              <div className="complaint-modal-overlay">

                <div className="complaint-modal">

                  <button
                    type="button"
                    className="complaint-modal-close"
                    onClick={() => setSelectedComplaint(null)}
                  >
                    ×
                  </button>

                  <h2>Complaint Details</h2>

                  <p>
                    <strong>Subject:</strong> {selectedComplaint.subject}
                  </p>

                  <p>
                    <strong>Type:</strong> {selectedComplaint.type}
                  </p>

                  <p>
                    <strong>Description:</strong> {selectedComplaint.description}
                  </p>

                  <p>
                    <strong>Status:</strong> {selectedComplaint.status}
                  </p>

                  <p>
                    <strong>Date:</strong> {selectedComplaint.date}
                  </p>

                  {selectedComplaint.reply && (
                    <p>
                      <strong>Admin Reply:</strong> {selectedComplaint.reply}
                    </p>
                  )}

                  <button
                    type="button"
                    className="modal-done-button"
                    onClick={() => setSelectedComplaint(null)}
                  >
                    Close
                  </button>

                </div>

              </div>

            )}

          </div>

        </section>

        <section className="complaint-bottom-banner">

          <div className="feedback-left">

            <div className="feedback-shield">
              🛡️
            </div>

            <div>
              <h3>We value your feedback!</h3>
              <p>
                Your complaint helps us improve our service.
              </p>
            </div>

          </div>

          <div className="feedback-right">

            <div>🎧</div>

            <section>
              <h4>Need Help?</h4>
              <p>Contact us: +92 300 0000001</p>
            </section>

          </div>

        </section>

      </main>

    </div>

  );

}

export default Complain_Dashboard;
