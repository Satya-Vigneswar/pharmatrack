import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => { 
    e.preventDefault();
    try {
      //const res = await axios.post("http://localhost:8000/RegisterAdmin/login/",form);
      const res = await axios.post(
      "http://localhost:8000/RegisterAdmin/login/",
      { ...form, login_type: "admin" } // <-- add this line
    );
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/admin/dashboard");
    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div>
       <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold">Pharmacy System</h2>
        <h4>Login Panel</h4><br/>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br/><br/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br/><br/>
        <button type="submit" class="btn btn-success" >Login</button>
       </form>
       <p>Don't have an account?<a href="/">Register</a></p>
    </div>
  );
}
