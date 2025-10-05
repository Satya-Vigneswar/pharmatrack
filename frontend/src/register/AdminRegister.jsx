import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm_password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/RegisterAdmin/register/admin/", form);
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
    <div>
       <form onSubmit={handleSubmit}>
        <h2>Pharmacy System</h2>
        <h4>Register as Sales Person</h4><br/>
        <input type="text" name="username" placeholder="Full Name" onChange={handleChange} required /><br/><br/>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br/><br/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br/><br/>
        <input type="password" name="confirm_password" placeholder="Confirm Password" onChange={handleChange} required /><br/><br/>
        <button type="submit"class="btn btn-danger">Register (SalesPerson)</button>
      </form>
      <p>Already have an account?<a href="/admin/login">Login</a></p>
    </div>
  ); 
}
