
import React, { useState } from "react";
import "./App.css";
import { useNavigate } from "react-router";
import axios from "axios";

function Logindashboard() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter email and password!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3050/login",
        {
          email: email.trim(),
          password: password
        }
      );

      const data = response.data;

      // CHECK BACKEND RESPONSE

      if (data.success !== true) {
        alert(
          data.message ||
          data.massage ||
          "Login failed!"
        );
        return;
      }

      // ROLE CASE-INSENSITIVE CHECK

      const role = String(data.roll || "")
        .trim()
        .toLowerCase();

      // REMEMBER USER

      if (remember) {
        localStorage.setItem("userRole", role);
        localStorage.setItem("userEmail", email.trim());
        localStorage.setItem("userId", data.userId);
      } else {
        localStorage.removeItem("userRole");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userId");
      }

      // DOCTOR DASHBOARD

      if (role === "doctor" || role === "admin") {

        alert("Doctor Login Successful!");

        navigate("/addmediciendashboard", {
          replace: true
        });

      }

      // CLIENT DASHBOARD

      else if (role === "client" || role === "clinet") {
  alert("Client Login Successful!");
  navigate("/orderplacedashboard");
}

      // UNKNOWN ROLE

      else {

        alert("Your account role is not recognized: " + role);

      }

    } catch (err) {

      console.log(
        "LOGIN ERROR:",
        err.response?.data || err.message
      );

      alert(
        err.response?.data?.message ||
        "Server error! Please try again."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="login-page">

      <div className="plus plus-one">+</div>
      <div className="plus plus-two">+</div>
      <div className="plus plus-three">+</div>

      <div className="login-container">

        {/* LEFT SIDE */}

        <div className="login-left">

          <div className="pharmacy-logo">

            <span className="logo-pill">💊</span>

            <div>
              <h1>MedCare</h1>
              <h2>Pharmacy</h2>
            </div>

          </div>

          <div className="welcome-text">

            <h1>
              Welcome <span>Back!</span>
            </h1>

            <p>
              Sign in to your account and
              get the best healthcare services.
            </p>

          </div>

          <div className="features">

            <p><span>✓</span> Fast Delivery</p>
            <p><span>✓</span> 100% Genuine Medicines</p>
            <p><span>✓</span> 24/7 Support</p>

          </div>

          <div className="medicine-art">

            <div className="leaf leaf-one">🌿</div>

            <div className="medicine-bottle">
              <div className="bottle-cap"></div>
              <div className="bottle-body">
                <span>+</span>
              </div>
            </div>

            <div className="tablet-pack">💊 💊</div>
            <div className="tablet-pack pack-two">💊 💊</div>

            <div className="leaf leaf-two">🌿</div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="login-right">

          <div className="user-icon">

            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="7" r="4"/>
              <path d="M4 21v-2a8 8 0 0 1 16 0v2z"/>
            </svg>

          </div>

          <h1 className="login-heading">
            Login to <span>MedCare</span>
          </h1>

          <p className="login-subtitle">
            Enter your details to continue
          </p>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="input-box">

              <span className="input-icon">✉</span>

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="input-box">

              <span className="input-icon">🔒</span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁"}
              </button>

            </div>

            {/* LOGIN OPTIONS */}

            <div className="login-options">

              <label className="remember">

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />

                Remember Me

              </label>

              <a href="/forgot-password">
                Forgot Password?
              </a>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >

              {loading ? "Please Wait..." : "⇥ Login"}

            </button>

          </form>

          <div className="or-divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <button type="button" className="social-button">
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <button type="button" className="social-button">
            <span className="facebook-icon">f</span>
            Continue with Facebook
          </button>

          <div className="register-text">

            Don't have an account?

            <a href="/register">
              {" "}Register ❯
            </a>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Logindashboard;
