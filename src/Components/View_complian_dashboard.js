
import React, { useState, useEffect } from "react";
import "./App.css";
import { Link } from "react-router";
import axios from "axios";

function View_complain_dashboard() {

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [replyText, setReplyText] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);

  // GET COMPLAINTS

  const getComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:3050/view_complain"
      );

      const data = Array.isArray(response.data)
        ? response.data
        : [];

      const formattedData = data.map((item, index) => {

        const complaintText = item.complain || "";

        const typeMatch = complaintText.match(
          /Complaint Type:\s*([^\n]*)/i
        );

        const subjectMatch = complaintText.match(
          /Subject:\s*([^\n]*)/i
        );

        const descriptionMatch = complaintText.match(
          /Description:\s*([\s\S]*)/i
        );

        let complaintDate = "N/A";

        if (item.createdAt) {
          complaintDate = new Date(
            item.createdAt
          ).toLocaleDateString();
        } else if (item._id && item._id.length >= 8) {
          const timestamp =
            parseInt(item._id.substring(0, 8), 16) * 1000;

          complaintDate = new Date(
            timestamp
          ).toLocaleDateString();
        }

        return {
          id: item._id || index,
          name: item.customerName || "N/A",
          contact: item.contactNumber || "N/A",
          type: typeMatch ? typeMatch[1].trim() : "General",
          subject: subjectMatch
            ? subjectMatch[1].trim()
            : complaintText,
          description: descriptionMatch
            ? descriptionMatch[1].trim()
            : complaintText,
          date: complaintDate,
          status: item.complainStatus || "Pending",
          reply: item.reply || ""
        };
      });

      setComplaints(formattedData);

    } catch (err) {
      console.log("Complaints Error:", err);

      setError(
        err.response?.data?.message ||
        "Complaints load nahi ho sakin!"
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getComplaints();
  }, []);

  // OPEN REPLY POPUP

  const openReplyPopup = (item) => {
    setSelectedComplaint(item);
    setReplyText(item.reply || "");
  };

  // REPLY COMPLAINT API

  const handleReply = async () => {

    if (!replyText.trim()) {
      alert("Please enter your reply!");
      return;
    }

    try {
      setReplyLoading(true);

      const response = await axios.put(
        `http://localhost:3050/reply_complain/${selectedComplaint.id}`,
        {
          reply: replyText.trim()
        }
      );

      alert(
        response.data.message || "Reply Added Successfully!"
      );

      setSelectedComplaint(null);
      setReplyText("");

      await getComplaints();

    } catch (err) {
      console.log(
        "REPLY ERROR:",
        err.response?.data || err.message
      );

      alert(
        err.response?.data?.message ||
        "Reply submit nahi ho saka!"
      );

    } finally {
      setReplyLoading(false);
    }
  };

  // SEARCH AND FILTER

  const filteredComplaints = complaints.filter((item) => {

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.contact.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      status === "All Status" || item.status === status;

    return searchMatch && statusMatch;
  });

  // STATISTICS

  const total = complaints.length;

  const pending = complaints.filter(
    item => item.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    item => item.status === "Replied"
  ).length;

  const inProgress = complaints.filter(
    item => item.status !== "Pending" &&
            item.status !== "Replied"
  ).length;

  return (

    <div className="complaints-dashboard">

      {/* SIDEBAR */}

      <aside className="complaints-sidebar">

        <div className="complaints-logo">
          <div className="complaints-logo-icon">
            💊<span>+</span>
          </div>
          <h2>MedCare</h2>
          <p>Pharmacy</p>
        </div>

        <nav className="medicine-nav">

          <Link to="/addmediciendashboard" className="medicine-nav-link">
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

          <Link to="/viewcomplaindashboard" className="medicine-nav-link active">
            <span>💬</span>
            View Complaints
          </Link>

        </nav>

        <div className="complaints-promo">
          <div>💊</div>
          <h3>Better Care</h3>
          <p>Healthier Tomorrow</p>
        </div>

        <a href="/" className="complaints-logout">
          ⇥ &nbsp; Logout
        </a>

      </aside>

      {/* MAIN CONTENT */}

      <main className="complaints-main">

        {/* HEADER */}

        <header className="complaints-header">

          <div className="complaints-top-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search complaints..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="complaints-user">
            <div className="complaints-bell">
              🔔
              <span>3</span>
            </div>

            <div className="complaints-avatar">D</div>
            <strong>Doctor</strong>
            <span>⌄</span>
          </div>

        </header>

        {/* HERO BANNER */}

        <section className="complaints-hero">

          <div className="complaints-hero-icon">
            💬
          </div>

          <div className="complaints-hero-title">
            <h1>View Complaints</h1>
            <p>Check all customer complaints and their replies.</p>
            <div className="complaints-line"></div>
          </div>

          <div className="complaints-hero-right">
            <h2>
              Healthy Community
              <br />
              <span>Our Mission</span>
            </h2>

            <p>Quality Medicines. Better Health.</p>
            <div className="doctor-emoji">👨🏻‍⚕️</div>
          </div>

        </section>

        {/* STATISTICS */}

        <section className="complaints-stats">

          <div className="complaint-stat-card">
            <div className="complaint-stat-icon blue">☏</div>
            <div>
              <p>Total Complaints</p>
              <h2>{total}</h2>
              <span>All complaints</span>
            </div>
            <div className="complaint-chart blue-chart">⌁</div>
          </div>

          <div className="complaint-stat-card">
            <div className="complaint-stat-icon green">◷</div>
            <div>
              <p>Pending</p>
              <h2>{pending}</h2>
              <span>Awaiting reply</span>
            </div>
            <div className="complaint-chart green-chart">⌁</div>
          </div>

          <div className="complaint-stat-card">
            <div className="complaint-stat-icon blue">✓</div>
            <div>
              <p>Replied</p>
              <h2>{resolved}</h2>
              <span>Replied complaints</span>
            </div>
            <div className="complaint-chart blue-chart">⌁</div>
          </div>

          <div className="complaint-stat-card">
            <div className="complaint-stat-icon orange">⌛</div>
            <div>
              <p>Other Status</p>
              <h2>{inProgress}</h2>
              <span>Other complaints</span>
            </div>
            <div className="complaint-chart orange-chart">⌁</div>
          </div>

        </section>

        {/* COMPLAINTS TABLE */}

        <section className="complaints-table-card">

          <div className="complaints-table-heading">

            <h2>
              <span>▤</span>
              All Complaints
            </h2>

            <div className="complaints-table-controls">

              <div className="complaints-search">
                <span>⌕</span>

                <input
                  type="text"
                  placeholder="Search complaints..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>All Status</option>
                <option>Pending</option>
                <option>Replied</option>
              </select>

            </div>

          </div>

          <div className="complaints-table-wrapper">

            <table className="complaints-table">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer Name</th>
                  <th>Contact</th>
                  <th>Subject</th>
                  <th>Complaint Date</th>
                  <th>Status</th>
                  <th>Reply</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="8" className="no-complaints">
                      Loading complaints...
                    </td>
                  </tr>

                ) : error ? (

                  <tr>
                    <td colSpan="8" className="no-complaints">
                      {error}
                    </td>
                  </tr>

                ) : filteredComplaints.length > 0 ? (

                  filteredComplaints.map((item, index) => (

                    <tr key={item.id}>

                      <td>{index + 1}</td>

                      <td className="complaint-name">
                        {item.name}
                      </td>

                      <td>{item.contact}</td>

                      <td>{item.subject}</td>

                      <td>{item.date}</td>

                      <td>
                        <span
                          className={`complaint-status ${
                            item.status === "Pending"
                              ? "pending"
                              : item.status === "Replied"
                              ? "resolved"
                              : "progress"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="complaint-reply">
                        {item.reply || "Not replied"}
                      </td>

                      <td>
                        <button
                          type="button"
                          className="complaint-view-btn"
                          onClick={() => openReplyPopup(item)}
                        >
                          ✎ Reply
                        </button>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="8" className="no-complaints">
                      No complaints found!
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          {/* TABLE FOOTER */}

          <div className="complaints-pagination">

            <p>
              Showing {filteredComplaints.length > 0 ? 1 : 0}
              {" "}to {filteredComplaints.length} of{" "}
              {filteredComplaints.length} complaints
            </p>

            <div>
              <button disabled>Previous</button>
              <button className="active-page">1</button>
              <button disabled>Next</button>
            </div>

          </div>

        </section>

        {/* BOTTOM BANNER */}

        <section className="complaints-bottom-banner">

          <div className="complaints-shield">✓</div>

          <div>
            <h2>Trusted Pharmacy for a Healthier Life</h2>
            <p>
              Quality Medicines &nbsp; | &nbsp;
              Affordable Prices &nbsp; | &nbsp;
              Fast & Reliable Service
            </p>
          </div>

          <div className="bottom-medicine">
            💊 💉
          </div>

        </section>

      </main>

      {/* REPLY COMPLAINT POPUP */}

      {selectedComplaint && (

        <div
          className="complaint-modal-overlay"
          onClick={() => {
            if (!replyLoading) {
              setSelectedComplaint(null);
              setReplyText("");
            }
          }}
        >

          <div
            className="complaint-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="modal-close"
              disabled={replyLoading}
              onClick={() => {
                setSelectedComplaint(null);
                setReplyText("");
              }}
            >
              ×
            </button>

            <div className="modal-icon">💬</div>

            <h2>Reply to Complaint</h2>

            <div className="modal-details">

              <p>
                <strong>Customer Name: </strong>
                {selectedComplaint.name}
              </p>

              <p>
                <strong>Contact: </strong>
                {selectedComplaint.contact}
              </p>

              <p>
                <strong>Subject: </strong>
                {selectedComplaint.subject}
              </p>

              <p>
                <strong>Description: </strong>
                {selectedComplaint.description}
              </p>

              <p>
                <strong>Date: </strong>
                {selectedComplaint.date}
              </p>

              <p>
                <strong>Status: </strong>
                {selectedComplaint.status}
              </p>

              <p>
                <strong>Previous Reply: </strong>
                {selectedComplaint.reply || "No reply yet"}
              </p>

            </div>

            <div style={{ marginTop: "20px" }}>

              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600"
                }}
              >
                Write Your Reply
              </label>

              <textarea
                rows="4"
                placeholder="Write reply to customer..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                disabled={replyLoading}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  resize: "vertical",
                  boxSizing: "border-box"
                }}
              />

            </div>

            <button
              type="button"
              className="modal-done"
              onClick={handleReply}
              disabled={replyLoading}
              style={{
                marginTop: "15px",
                opacity: replyLoading ? 0.6 : 1
              }}
            >
              {replyLoading ? "Sending..." : "Submit Reply"}
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default View_complain_dashboard;
