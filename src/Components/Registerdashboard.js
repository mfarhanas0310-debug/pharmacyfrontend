
import React, { useState } from "react";
import "./App.css";
import axios from "axios";

function Registerdashboard() {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.fullName.value.trim();
    const email = form.email.value.trim();
    const contact = form.contact.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (
      !name ||
      !email ||
      !contact ||
      !password ||
      !confirmPassword
    ) {
      alert("Please fill all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:3050/register",
        {
          name: name,
          email: email,
          contact: contact,
          password: password,
          role: "Client"
        }
      );

      alert(
        response.data.message ||
        response.data ||
        "Registration Successful!"
      );

      form.reset();

      // Registration ke baad login page open
      window.location.href = "/login";

    } catch (err) {

      console.log(
        "REGISTER ERROR:",
        err.response?.data || err.message
      );

      alert(
        err.response?.data?.message ||
        err.response?.data ||
        "Registration Failed! Please try again."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="register-page">

      <div className="bg-plus plus-one">+</div>
      <div className="bg-plus plus-two">+</div>
      <div className="bg-plus plus-three">+</div>

      <div className="register-container">

        {/* LEFT SIDE */}

        <div className="register-left">

          <div className="register-logo">
            <span className="register-logo-icon">💊</span>

            <div>
              <h1>MedCare</h1>
              <h2>Pharmacy</h2>
            </div>
          </div>

          <div className="join-content">
            <h1>
              Join <span>MedCare</span>
              <br />
              Today!
            </h1>

            <p>
              Get quality medicines,
              better care and exclusive offers.
            </p>
          </div>

          <div className="register-features">
            <p><span>✓</span> Fast Delivery</p>
            <p><span>✓</span> 100% Genuine Medicines</p>
            <p><span>✓</span> 24/7 Support</p>
          </div>

          <div className="register-medicine-art">

            <div className="register-leaf leaf-left">🌿</div>

            <div className="register-bottle">
              <div className="register-cap"></div>

              <div className="register-bottle-body">
                <span>+</span>
              </div>
            </div>

            <div className="register-pills">
              💊 💊
            </div>

            <div className="register-leaf leaf-right">🌿</div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="register-right">

          <div className="register-user-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="10" cy="7" r="4"/>
              <path d="M2 21v-2a8 8 0 0 1 16 0v2z"/>
              <path
                d="M19 8v6m-3-3h6"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h1 className="register-heading">
            Create Your <span>Account</span>
          </h1>

          <p className="register-subtitle">
            Join MedCare Pharmacy for a healthier life.
          </p>

          <form onSubmit={handleRegister}>

            {/* FULL NAME */}

            <div className="register-input">
              <span>✉</span>

              <input
                type="text"
                placeholder="Full Name"
                name="fullName"
                required
              />
            </div>

            {/* EMAIL */}

            <div className="register-input">
              <span>✉</span>

              <input
                type="email"
                placeholder="Email Address"
                name="email"
                required
              />
            </div>

            {/* CONTACT */}

            <div className="register-input">
              <span>📞</span>

              <input
                type="tel"
                placeholder="Contact Number"
                name="contact"
                required
              />
            </div>

            {/* PASSWORD */}

            <div className="register-input">
              <span>🔒</span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                name="password"
                required
              />

              <button
                type="button"
                className="register-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>

            {/* CONFIRM PASSWORD */}

            <div className="register-input">
              <span>🔒</span>

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                name="confirmPassword"
                required
              />

              <button
                type="button"
                className="register-eye"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "🙈" : "👁"}
              </button>
            </div>

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              {loading
                ? "Please Wait..."
                : "♟ Register"
              }
            </button>

          </form>

          <div className="register-divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <button type="button" className="register-social">
            <span className="register-google">G</span>
            Continue with Google
          </button>

          <button type="button" className="register-social">
            <span className="register-facebook">f</span>
            Continue with Facebook
          </button>

          <div className="already-account">
            Already have an account?

            <a href="/login">
              Login →
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Registerdashboard;
