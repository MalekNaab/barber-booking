import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import axios from "axios";


const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.VITE_API_URL || "http://localhost:5000");


function AdminLogin() {

  const navigate =
    useNavigate();

  const [
    email,
    setEmail,
  ] = useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");


  const login =
    async (event) => {

      event.preventDefault();

      setError("");
      setLoading(true);


      try {

        const response =
          await axios.post(
            `${API_URL}/api/auth/login`,
            {
              email,
              password,
            }
          );


        sessionStorage.setItem(
          "adminToken",
          response.data.token
        );


        navigate(
          "/admin"
        );


      } catch (err) {

        setError(
          err.response?.data?.message ||
          "Unable to login."
        );

      } finally {

        setLoading(false);
      }
    };


  return (
    <div className="admin-login-page">

      <div className="admin-login-shell">

        <div className="admin-login-brand">

          <span className="admin-brand-main">
            THE FADE
          </span>

          <span className="admin-brand-sub">
            ADMIN
          </span>

        </div>


        <div className="admin-login-content">

          <div className="section-label">
            <span></span>
            Secure Access
          </div>

          <h1>
            ADMIN
            <br />
            LOGIN.
          </h1>

          <p>
            Sign in to manage bookings,
            customer details and barber
            schedules.
          </p>


          <form
            className="admin-login-form"
            onSubmit={login}
          >

            <label>
              Email Address

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                placeholder="admin@thefade.com"
                autoComplete="username"
              />
            </label>


            <label>
              Password

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder="Enter password"
                autoComplete="current-password"
              />
            </label>


            {error && (
              <div className="admin-login-error">
                <i className="bi bi-exclamation-circle"></i>
                {error}
              </div>
            )}


            <button
              type="submit"
              disabled={loading}
            >

              {loading
                ? "Signing In..."
                : "Sign In"}

              {!loading && (
                <i className="bi bi-arrow-right"></i>
              )}

            </button>

          </form>


          <a
            href="/"
            className="admin-login-back"
          >
            <i className="bi bi-arrow-left"></i>
            Back to website
          </a>

        </div>

      </div>

    </div>
  );
}


export default AdminLogin;

