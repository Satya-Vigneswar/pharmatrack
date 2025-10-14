import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm_password: "" });
  const navigate = useNavigate();
  // const API_BASE = 'http://127.0.0.1:8000';
  const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com/';
  

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/RegisterAdmin/register/admin/`, form);
      alert("Admin registered successfully!");
      navigate("/admin/login");
    // } catch (err) {
    //   alert(err.response?.data?.detail || "Registration failed");
    // }
       }catch (err) {
        alert(JSON.stringify(err.response?.data) || "Registration failed");
       }
  };

  return (
    // <section className="container py-5">
    //    <div className="row align-items-center">
    //       <div className="col-md-6 text-center mb-4 mb-4 md-0">
    //         <img src="/images/pharmaregister.jpg" className="image-fluid rounded shadow"
    //         style={{ maxHeight: "450px", objectFit: "cover" }}></img>
    //       </div>
    //       <div className="col-md-6">
    //         <div className="card shadow p-4 border-0">
    //           <form onSubmit={handleSubmit}>
    //           <h2>Pharmacy System</h2>
    //           <h4>Register as Sales Person</h4><br/>
    //           <input type="text" name="username" placeholder="Full Name" onChange={handleChange} required /><br/><br/>
    //           <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br/><br/>
    //           <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br/><br/>
    //           <input type="password" name="confirm_password" placeholder="Confirm Password" onChange={handleChange} required /><br/><br/>
    //           <button type="submit"class="btn btn-danger">Register (SalesPerson)</button>
    //           </form>
    //           <p>Already have an account?<a href="/admin/login">Login</a></p>
    //         </div>
            
    //       </div>
    // </div>
    // </section>
    <div className="container py-5">
  <div className="row align-items-center">
    {/* Left Side - Image */}
    <div className="col-md-6 text-center mb-4 mb-md-0">
      <img
        src="/images/register.png"
        className="img-fluid rounded shadow"
        alt="Pharmacy Register"
        style={{ maxHeight: "450px", objectFit: "cover" }}
      />
    </div>

    {/* Right Side - Form */}
    <div className="col-md-6">
      <div className="card shadow p-4 border-0">
        <h2 className="text-primary mb-3 fw-bold">Pharmacy System</h2>
        <h4 className="mb-4">Register as Sales Person</h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
          </div>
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
          <div className="mb-3">
            <input
              type="password"
              name="confirm_password"
              className="form-control"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-danger w-100">
            Register (SalesPerson)
          </button>
        </form>
        <p className="mt-3 text-center">
          Already have an account?{" "}
          <a href="/admin/login" className="text-decoration-none text-primary fw-semibold">
            Login
          </a>
        </p>
      </div>
    </div>
  </div>
</div>

  ); 
}
