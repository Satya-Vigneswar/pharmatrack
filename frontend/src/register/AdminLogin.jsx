import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  // const API_BASE = 'http://127.0.0.1:8000';
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
  const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/RegisterAdmin/login/`, form);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "sales") {
        navigate("/sales/dashboard/");
      } else {
        navigate("/user/dashboard");
      }

    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="/images/register.png"
            className="img-fluid rounded shadow"
            alt="Pharmacy Login"
            style={{ maxHeight: "450px", objectFit: "cover" }}
          />
        </div>

        {/* Right Side - Login Form */}
        <div className="col-md-6">
          <div className="card shadow p-4 border-0">
            <h2 className="text-primary fw-bold mb-3">Pharmacy System</h2>
            <h4 className="mb-4">Login Panel</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-success w-100">
                Login
              </button>
            </form>

            <p className="mt-3 text-center">
              Don’t have an account?{" "}
              <a href="/" className="text-decoration-none text-primary fw-semibold">
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>

  );
}
