
import React, { useState, useEffect } from "react";
import "./App.css";
import { Link } from "react-router";
import axios from "axios";

function View_reply() {

  const [search, setSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET REPLIES FROM BACKEND

  const getReplies = async () => {
    try {
      setLoading(true);
      setError("");

      // First get all complaints
      const response = await axios.get(
        "http://localhost:3050/view_complain"
      );

      const data = Array.isArray(response.data)
        ? response.data
        : [];

      // Only get complaints which have been replied to
      const repliedComplaints = data.filter(
        item =>
          item.complainStatus === "Replied" && item.reply
      );

      // Call your reply API for each complaint ID
      const replyResults = await Promise.all(
        repliedComplaints.map(async (item) => {

          try {
            const replyResponse = await axios.get(
              `http://localhost:3050/view_reply_on_complain/${item._id}`
            );

            const replyData = replyResponse.data;
            const complainText = replyData.complain || "";

            const typeMatch = complainText.match(
              /Complaint Type:\s*([^\n]*)/i
            );

            const subjectMatch = complainText.match(
              /Subject:\s*([^\n]*)/i
            );

            const descriptionMatch = complainText.match(
              /Description:\s*([\s\S]*)/i
            );

            let complaintDate = "N/A";

            if (item.createdAt) {
              complaintDate = new Date(
                item.createdAt
              ).toLocaleDateString();
            } else if (item._id) {
              complaintDate = new Date(
                parseInt(item._id.substring(0, 8), 16) * 1000
              ).toLocaleDateString();
            }

            let replyDate = "N/A";

            if (replyData.replyDate) {
              replyDate = new Date(
                replyData.replyDate
              ).toLocaleDateString();
            }

            return {
              id: item._id,
              customerName: replyData.customerName || "N/A",
              subject: subjectMatch
                ? subjectMatch[1].trim()
                : complainText,
              type: typeMatch
                ? typeMatch[1].trim()
                : "General",
              description: descriptionMatch
                ? descriptionMatch[1].trim()
                : complainText,
              date: complaintDate,
              replyDate: replyDate,
              status: replyData.complainStatus || "Pending",
              reply: replyData.reply || ""
            };

          } catch (err) {
            console.log(
              "Individual Reply Error:",
              item._id,
              err.response?.data || err.message
            );

            return null;
          }

        })
      );

      setComplaints(
        replyResults.filter(item => item !== null)
      );

    } catch (err) {
      console.log("GET REPLIES ERROR:", err);

      setError(
        err.response?.data?.message ||
        "Replies load nahi ho sakin!"
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReplies();
  }, []);

  // SEARCH COMPLAINTS

  const filteredComplaints = complaints.filter((item) =>
    item.subject.toLowerCase().includes(search.toLowerCase()) ||
    item.type.toLowerCase().includes(search.toLowerCase()) ||
    item.status.toLowerCase().includes(search.toLowerCase()) ||
    item.reply.toLowerCase().includes(search.toLowerCase())
  );

  // OPEN COMPLAINT DETAILS

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
  };

  // CLOSE POPUP

  const closePopup = () => {
    setSelectedComplaint(null);
  };

  return (

    <div className="reply-dashboard">

      {/* SIDEBAR */}

      <aside className="reply-sidebar">

        <div className="reply-logo">

          <div className="reply-logo-icon">
            💊<span>+</span>
          </div>

          <h2>MedCare</h2>
          <p>Pharmacy</p>

        </div>

        <nav className="complaint-nav">

          <Link to="/orderplacedashboard" className="complaint-nav-link">
            <span>🛒</span>
            Place Order
          </Link>

          <Link to="/complaindashboard" className="complaint-nav-link">
            <span>✏️</span>
            Register Complain
          </Link>

          <Link to="/viewreply" className="complaint-nav-link active">
            <span>💬</span>
            View Reply on Complain
          </Link>

        </nav>

        <div className="reply-sidebar-promo">

          <div className="reply-promo-image">
            💊 🧴
          </div>

          <h3>Healthy Life</h3>
          <h3>Our Priority</h3>

        </div>

        <a href="/login" className="reply-logout">
          <span>⇥</span>
          Logout
        </a>

      </aside>

      {/* MAIN CONTENT */}

      <main className="reply-main">

        {/* HERO BANNER */}

        <section className="reply-hero">

          <div className="reply-hero-icon">
            💬
          </div>

          <div className="reply-hero-text">

            <h1>View Reply on Complain</h1>

            <p>
              Check the reply status of your complaints
            </p>

          </div>

          <div className="reply-hero-doctor">

            <div className="reply-doctor-message">
              We are here
              <br />
              to help you!
            </div>

            <div className="reply-doctor-image">
              👩🏻‍⚕️
            </div>

          </div>

        </section>

        {/* COMPLAINTS TABLE CARD */}

        <section className="reply-complaints-card">

          <div className="reply-card-heading">

            <h2>
              <span>💬</span>
              Your Complaints & Replies
            </h2>

          </div>

          {/* SEARCH */}

          <div style={{ padding: "15px" }}>

            <input
              type="text"
              placeholder="Search complaints or replies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-control"
            />

          </div>

          {/* TABLE */}

          <div className="reply-table-wrapper">

            <table className="reply-table">

              <thead>

                <tr>
                  <th>#</th>
                  <th>Subject</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Admin Reply</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="7" className="reply-no-data">
                      Loading replies...
                    </td>
                  </tr>

                ) : error ? (

                  <tr>
                    <td colSpan="7" className="reply-no-data">
                      {error}
                    </td>
                  </tr>

                ) : filteredComplaints.length > 0 ? (

                  filteredComplaints.map((item, index) => (

                    <tr key={item.id}>

                      <td>{index + 1}</td>

                      <td className="reply-subject">
                        {item.subject}
                      </td>

                      <td>{item.type}</td>

                      <td>{item.date}</td>

                      <td>

                        <span className="reply-status reply-resolved">
                          {item.status}
                        </span>

                      </td>

                      <td className="reply-message-cell">
                        {item.reply}
                      </td>

                      <td>

                        <button
                          type="button"
                          className="reply-view-button"
                          onClick={() => handleView(item)}
                        >
                          <span>◎</span>
                          View
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="7" className="reply-no-data">
                      No Reply found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* NEED HELP BANNER */}

        <section className="reply-help-banner">

          <div className="reply-help-left">

            <div className="reply-help-icon">
              ✓
            </div>

            <div>

              <h2>Need Help?</h2>

              <p>
                If you have any other query, feel free to contact our support team.
              </p>

            </div>

          </div>

          <a
            href="tel:+923001234567"
            className="reply-contact-button"
          >

            <span>🎧</span>
            Contact Support

          </a>

        </section>

        {/* COMPLAINT DETAILS POPUP */}

        {selectedComplaint && (

          <div
            className="reply-modal-overlay"
            onClick={closePopup}
          >

            <div
              className="reply-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                type="button"
                className="reply-modal-close"
                onClick={closePopup}
              >
                ×
              </button>

              <div className="reply-modal-icon">
                💬
              </div>

              <h2>Complaint Details</h2>

              <div className="reply-detail">

                <label>Complaint Subject</label>
                <p>{selectedComplaint.subject}</p>

              </div>

              <div className="reply-detail">

                <label>Complaint Type</label>
                <p>{selectedComplaint.type}</p>

              </div>

              <div className="reply-detail">

                <label>Complaint Description</label>
                <p>{selectedComplaint.description}</p>

              </div>

              <div className="reply-detail">

                <label>Complaint Date</label>
                <p>{selectedComplaint.date}</p>

              </div>

              <div className="reply-detail">

                <label>Reply Date</label>
                <p>{selectedComplaint.replyDate}</p>

              </div>

              <div className="reply-detail">

                <label>Complaint Status</label>

                <span className="reply-status reply-resolved">
                  {selectedComplaint.status}
                </span>

              </div>

              <div className="reply-detail admin-reply-detail">

                <label>Admin Reply</label>

                <p>{selectedComplaint.reply}</p>

              </div>

              <button
                type="button"
                className="reply-modal-done"
                onClick={closePopup}
              >
                Close
              </button>

            </div>

          </div>

        )}

      </main>

    </div>

  );

}

export default View_reply;
