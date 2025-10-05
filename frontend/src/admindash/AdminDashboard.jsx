import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import Medicines from "./medicines";
import Categories from "./Categories";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);
  // <h1>Welcome Admin Dashboard</h1>
  // {user && <p>Logged in as: {user.email}</p>}

//   useEffect(() => {
//     const token = localStorage.getItem("access");
//     if (!token) {
//       window.location.href = "/admin/login";
//       return;
//     }

//     axios.get("http://localhost:8000/RegisterAdmin/me/", {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//       .then(res => setUser(res.data))
//       .catch(() => {
//         localStorage.clear();
//         window.location.href = "/admin/login";
//       });
//   }, []);

//   //   return (
//   //     <div>
//   //       <nav class="navbar bg-body-tertiary">
//   //         <div class="container-fluid">
//   //           <h5>PHARMACY</h5>
//   //           <div class="d-flex">
//   //               <a href="#"><i class="fa-solid fa-bell"></i></a>
//   //           </div>
//   //         </div>
//   //       </nav>

//   //       <div class="offcanvas offcanvas-start show" tabindex="-1" id="offcanvas" aria-labelledby="offcanvasLabel">
//   //         <div class="offcanvas-header">
//   //           <h5 class="offcanvas-title" id="offcanvasLabel">Offcanvas</h5>
//   //           <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
//   //         </div>
//   //         <div class="offcanvas-body">
//   //         Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.
//   //         </div>
//   //       </div>

//   //     </div>
//   //   );
//   // }


//   //   return (
//   //     <div>
//   //       {/* Navbar */}
//   //       <nav className="navbar bg-body-tertiary fixed-top">
//   //         <div className="container-fluid d-flex justify-content-between align-items-center px-3">
//   //           <h5 className="m-0">PHARMACY</h5>
//   //           <a href="#"><i className="fa-solid fa-bell"></i></a>
//   //         </div>
//   //       </nav>

//   //       {/* Sidebar (left) */}
//   //       <div
//   //         className="offcanvas offcanvas-start show"
//   //         tabIndex="-1"
//   //         id="offcanvas"
//   //         aria-labelledby="offcanvasLabel"
//   //         style={{
//   //           position: 'fixed',
//   //           top: '56px', // height of navbar
//   //           height: 'calc(100% - 56px)',
//   //           borderRight: '1px solid #ddd',
//   //           width: '250px',
//   //           visibility: 'visible',
//   //           transform: 'none', // keeps it visible instead of hidden
//   //         }}
//   //       >
//   //         <div className="offcanvas-header">
//   //           <h5 className="offcanvas-title" id="offcanvasLabel">Menu</h5>
//   //           <button
//   //             type="button"
//   //             className="btn-close"
//   //             data-bs-dismiss="offcanvas"
//   //             aria-label="Close"
//   //           ></button>
//   //         </div>
//   //         <div className="offcanvas-body">
//   //           <ul className="list-unstyled">
//   //             <li><a href="#" className="text-decoration-none d-block py-2">Dashboard</a></li>
//   //             <li><a href="#" className="text-decoration-none d-block py-2">Medicines</a></li>
//   //             <li><a href="#" className="text-decoration-none d-block py-2">Orders</a></li>
//   //             <li><a href="#" className="text-decoration-none d-block py-2">Reports</a></li>
//   //           </ul>
//   //         </div>
//   //       </div>

//   //       {/* Main Content Area */}
//   //       <div style={{ marginLeft: '250px', marginTop: '56px', padding: '20px' }}>
//   //         <h4>Welcome to the Pharmacy Dashboard</h4>
//   //         <p>This is where your main content goes.</p>
//   //       </div>
//   //     </div>
//   //   );
//   // }

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/admin/login/');
  }

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar bg-body-tertiary fixed-top" style={{zIndex: 2000,}}>
        <h5 className="m-0">PHARMACY</h5>
        <button onClick={toggleSidebar} className="btn btn-sm btn-outline-secondary">☰</button>
        <a href="#"><i className="fa-solid fa-bell"></i></a>
        <button onClick={handlelogout}>Logout</button>
      </nav>

      {/* Sidebar */}
      {isOpen && (
        <div
          className="offcanvas offcanvas-start show"
          tabIndex="-1"
          id="offcanvas"
          aria-labelledby="offcanvasLabel"
          style={{
            position: "fixed",
            top: "56px",
            height: "calc(100% - 56px)",
            borderRight: "1px solid #ddd",
            width: "250px",
            visibility: "visible",
            transform: "none",
            zIndex: 1500, // sidebar overlays content but stays under navbar

          }}
        >

          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasLabel">Menu</h5>
          </div>
          <div className="offcanvas-body">
            <ul className="list-unstyled text-decoration-none">
              <li><Link to="/admin/dashboard" className="text-decoration-none d-block py-2">Dashboard</Link></li>
              <li><Link to="/admin/dashboard/medicines" className="text-decoration-none d-block py-2">Medicines</Link></li>
              <li><Link to="/admin/dashboard/categories" className="text-decoration-none d-block py-2">Categories</Link></li>
              <li><Link to="#" className="text-decoration-none d-block py-2">Reports</Link></li>
              <li>
                {/* <select id="purchase">
                  <option value="">Purchase</option>
                  <option value="">Add Purchase</option>
                </select> */}
                  <select id="purchase-select" name="purchase">
                      <option value="">Purchase</option>
                      <option value="add">Add Purchase</option>
                  </select>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Overlay for small & medium screens */}
      {isOpen && (
        <div
          className="overlay"
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            top: "56px",
            left: 0,
            width: "100%",
            height: "calc(100% - 56px)",
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 1000,
            display: "none", // hidden by default; shown via CSS
          }}
        ></div>
      )}


      {/* Main Content */}
      <main
        style={{
          marginTop: "56px", // push below navbar
          marginLeft: isOpen ? "250px" : "0", // shift when sidebar opens
          transition: "margin-left 0.3s ease", // smooth slide
          padding: "20px",
        }}
      >
        {/* 🔁 Nested routes (content changes here) */}
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="medicines" element={<Medicines />} />
          <Route path="categories" element={<Categories />} />
        </Routes>
      </main>
    </div>
  );
}

