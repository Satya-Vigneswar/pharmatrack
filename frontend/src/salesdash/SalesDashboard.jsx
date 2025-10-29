import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import {fetchWithAuth } from "../services/api";
import { NavLink } from "react-router-dom";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Sales from "./Sale/Sales";
import AddSales from "./Sale/AddSale";
import PurchaseReport from "./Reports/PurchaseReport";
import SaleReport from "./Reports/SaleReport";

export default function SalesDashboard() {
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);//sidebar toggle
  const [openReport, setOpenReport] = useState(false);
  const [openSales, setOpenSales] = useState(false);
  const [profile, setProfile] = useState(null);
  const [openProfile, setOpenProfie] = useState(false);
  // const API_BASE = `http://127.0.0.1:8000`;
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
  const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

  // <h1>Welcome Admin Dashboard</h1>
  // {user && <p>Logged in as: {user.email}</p>}

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/admin/login/');
  }

  useEffect(() => {
    fetchProfile();
  },[])

 
const fetchProfile = async () => {
  try {
    const res = await fetchWithAuth(`${API_BASE}/RegisterAdmin/my-profile/`);

    if (res && res.ok) {
      const data = await res.json();
      setProfile(data);
    } else {
      console.error("Failed to fetch profile");
    }
  } catch (err) {
    console.error("Error fetching profile:", err);
  }
};

  return (
    <div>
     <nav
        className="navbar bg-body-tertiary fixed-top p-3 border-bottom"
        style={{ zIndex: 2000 }}
      >
        <div className="d-flex align-items-center">
          <img
            src="/images/navlogo.png"
            alt="pharma-logo"
            style={{ width: "185px", height: "35px" }}
            className="p-1"
          />
          <button
            onClick={toggleSidebar}
            className="btn btn-sm btn-outline-secondary ms-2"
          >
            ☰
          </button>
        </div>

        <div className="ms-auto d-flex align-items-center gap-2 position-relative">
          {/* Profile Icon */}
          <div
            onClick={() => setOpenProfie(!openProfile)}
            style={{
              cursor: "pointer",
              padding: 0, // ✨ remove extra padding
              display: "flex",
              alignItems: "center",
            }}
          >
            {profile?.profile_picture ? (
              <img
                src={`${API_BASE}${profile.profile_picture}`}
                alt="Profile"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <p className="m-0">No profile</p>
            )}
            <i
              className={`ms-1 bi ${openProfile ? "bi-chevron-up" : "bi-chevron-down"}`}
              style={{ fontSize: "14px" }}
            ></i>
          </div>

          {/* Dropdown Menu */}
          {openProfile && (
            <ul
              className="list-unstyled shadow border bg-white rounded"
              style={{
                position: "absolute",
                top: "100%", // ✨ makes it appear below the navbar
                right: 0,
                marginTop: "8px",
                minWidth: "135px",
                zIndex: 3000,
              }}
            >
              <li>
                <NavLink
                  to="/sales/dashboard/profile"
                  className={({ isActive }) =>
                    `fw-semibold nav-item rounded text-decoration-none d-block px-3 py-2 ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  My Profile
                </NavLink>
              </li>
              <li>
                <button
                  onClick={handlelogout}
                  className="fw-semibold nav-item rounded text-decoration-none d-block w-100 text-start px-3 py-2 text-dark btn btn-link btn-danger"
                  style={{ textDecoration: "none" }}
                >
                  Logout
                </button>
              </li>

            </ul>
          )}
        </div>
      </nav>

      {/* Sidebar */}
      {isOpen && (
        <div
          className="offcanvas offcanvas-start show"
          // tabIndex="-1"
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

          <div className="offcanvas-header bg-light border-bottom pt-3">
            <h5 className="offcanvas-title fw-bold text-primary" id="offcanvasLabel">
              Main
            </h5>
          </div>

          <div className="offcanvas-body">
            <ul className="list-unstyled">
              <li className="mb-2">
                <NavLink
                  to="/sales/dashboard"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-speedometer2 me-2"></i> Dashboard
                </NavLink>
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenSales(!openSales)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-basket me-2"></i>Sales <i className={`bi ms-auto ${openSales ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openSales && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/sales/dashboard/sales"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Sales</NavLink></li>
                    <li><NavLink to="/sales/dashboard/addsales"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Add Sales</NavLink></li>
                  </ul>
                )}
              </li>
       
              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenReport(!openReport)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-bar-chart me-1"></i>Reports<i className={`bi ms-auto ${openReport ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openReport && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/sales/dashboard/salereport"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Sales Report</NavLink></li>
                    <li><NavLink to="/sales/dashboard/purchasereport"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Purchase Report</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-2">
                <NavLink
                  to="/sales/dashboard/profile"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-person-circle me-1"></i>Profile
                </NavLink>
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
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="profile" element={<Profile/>}/>
          <Route path="sales" element={<Sales/>}/>
          <Route path="addsales" element={<AddSales/>}/>
          <Route path="purchasereport" element={<PurchaseReport/>}/>
          <Route path="salereport" element={<SaleReport/>}/>
        </Routes>
      </main>
    </div>
  );
}

