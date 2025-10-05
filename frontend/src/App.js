// import React from "react";
// import Mytest from "./Mytest";
// function App() {
//   return (
//     <div>
//       <Mytest />
//     </div>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminRegister from "./register/AdminRegister";
import AdminLogin from "./register/AdminLogin";
import AdminDashboard from "./admindash/AdminDashboard";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
