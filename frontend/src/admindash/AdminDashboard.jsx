import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import Categories from "./Categories";
import Purchase from "./Purchace/Purchase";
import AddPurchase from "./Purchace/AddPurchase";
import Products from "./Products/Products";
import AddProduct from "./Products/AddProduct";
import Sales from "./Sale/Sales"; 
import AddSales from "./Sale/AddSale";
import Supplier from "./Supplier/Supplier";
import AddSupplier from "./Supplier/AddSupplier";
import Users from "./Users/Users";
import AddUser from "./Users/AddUser";
import SaleReport from "./Reports/SaleReport";
import PurchaseReport from "./Reports/PurchaseReport";
import Profile from "./Profile";
import Settings from "./Settings";
import {fetchWithAuth } from "../services/api";
import { NavLink } from "react-router-dom";

export default function AdminDashboard() {
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);//sidebar toggle
  const [openPurchase, setOpenPurchase] = useState(false);
  const [openProduct, setOpenProduct] = useState(false);
  const [openSales, setOpenSales] = useState(false);
  const [openSupplier, setOpenSupplier] = useState(false);
  const [openReport, setOpenReport] = useState(false);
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

  // const fetchProfile = async () => {
  //   try {
  //     const token = localStorage.getItem("access"); // Using correct token key
  //     const res = await fetch(`${API_BASE}/RegisterAdmin/my-profile/`, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     if (res.ok) {
  //       const data = await res.json();
  //       console.log('Profile data received:', data);
  //       setProfile(data);
  //     } else {
  //       console.error('Failed to fetch profile:', res.status);
  //     }
  //   } catch (err) {
  //     console.error('Error fetching profile:', err);
  //   }
  // };

  // const handlepurchase = (e) => {
  //   const value = e.target.value;
  //   if (value) {
  //     navigate(value);
  //   }
  // }
  // const handleproduct = (e) => {
  //   const value = e.target.value;
  //   if (value) {
  //     navigate(value);
  //   }
  // }
//   const fetchProfile = async () => {
//   let token = localStorage.getItem("access");

//   let res = await fetch(`${API_BASE}/RegisterAdmin/my-profile/`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });

//   if (res.status === 401) {
//     token = await refreshAccessToken();
//     if (!token) return; // can't refresh, user needs to log in again

//     // Retry original request with new token
//     res = await fetch(`${API_BASE}/RegisterAdmin/my-profile/`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//   }

//   if (res.ok) {
//     const data = await res.json();
//     setProfile(data);
//   } else {
//     console.error("Failed to fetch profile:", res.status);
//   }
// };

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
      {/* <nav className="navbar bg-body-tertiary fixed-top p-3 border-bottom" style={{ zIndex: 2000 }}>
        <div className="d-flex align-items-center">
          <h5 className="m-0 me-3">PHARMACY</h5>
          <img src="/images/navlogo.png" alt="pharma-logo" style={{ width: "185px", height: "35px" }} className="p-1"></img>
          <button onClick={toggleSidebar} className="btn btn-sm btn-outline-secondary">☰</button>
        </div>
        <div className="ms-auto d-flex align-items-center gap-2">
          <a href="#"><i className="fa-solid fa-bell"></i></a>
                     <button onClick={handlelogout} className="btn btn-sm btn-outline-danger">Logout</button>
          <select className="form-control w-2 h-2">
            <option value=""> 
              {profile?.profile_picture ? (
              <img src={`${API_BASE}${profile.profile_picture}`} alt="Profile" width="10px" />) : 
              (<p>No profile</p>)}
            </option>
            <option value="">My Profile</option>
            <option value="">Settings</option>
            <option value="">Logout</option>
          </select>
          <ul className="list-unstyled">
            <li>
              <div className="nav-item p-2 fw-semibold text-darkcursor-pointer" onClick={() => setOpenProfie(!openProfile)} style={{ cursor: "pointer" }}>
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
              </div>
              {openProfile &&(
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/purchase"
                      className={({ isActive }) => `nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>My profile</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addpurchase"
                      className={({ isActive }) => `nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Settings</NavLink></li>
                  </ul>
                )}

            </li>
          </ul>
        </div>
      </nav> */}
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
        <div>
          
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
                  to="/admin/dashboard/profile"
                  className={({ isActive }) =>
                    `fw-semibold nav-item rounded text-decoration-none d-block px-3 py-2 ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  My Profile
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin/dashboard/settings"
                  className={({ isActive }) =>
                    `fw-semibold nav-item rounded text-decoration-none d-block px-3 py-2 ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  Settings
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
                  to="/admin/dashboard"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-speedometer2 me-2"></i> Dashboard
                </NavLink>
              </li>

              <li className="mb-2">
                <NavLink
                  to="/admin/dashboard/categories"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                  onMouseEnter={(e) => (e.currentTarget.style.border = "2px solid #0d6efd")}
                  onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                >
                  <i className="bi bi-tags me-2"></i> Categories
                </NavLink>
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenPurchase(!openPurchase)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-cart4 me-2"></i> Purchase <i className={`bi ms-auto ${openPurchase ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openPurchase && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/purchase"
                      className={({ isActive }) => `nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>View Purchase</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addpurchase"
                      className={({ isActive }) => `nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Add Purchase</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenProduct(!openProduct)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-box-seam me-2"></i>Products <i className={`bi ms-auto ${openProduct ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openProduct && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/products"
                      className={({ isActive }) => `nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Products</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addproduct"
                      className={({ isActive }) => `nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Add Products</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenSales(!openSales)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-basket me-2"></i>Sales <i className={`bi ms-auto ${openSales ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openSales && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/sales"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Sales</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addsales"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Add Sales</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenSupplier(!openSupplier)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-truck me-1"></i>Supplier<i className={`bi ms-auto ${openSupplier ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openSupplier && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/supplier"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Supplier</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addsupplier"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Add Supplier</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenReport(!openReport)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-bar-chart me-1"></i>Reports<i className={`bi ms-auto ${openReport ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openReport && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/salereport"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Sales Report</NavLink></li>
                    <li><NavLink to="/admin/dashboard/purchasereport"
                      className={({ isActive }) => `nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive ? "bg-primary text-white" : "text-dark"}`}>Purchase Report</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-2">
                <NavLink
                  to="/admin/dashboard/user"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-people me-2"></i>Users
                </NavLink>
              </li>

              <li className="mb-2">
                <NavLink
                  to="/admin/dashboard/profile"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-person-circle me-1"></i>Profile
                </NavLink>
              </li>

              {/* <li className="mb-2">
                <NavLink
                  to="/admin/dashboard/settings"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-gear me-1"></i>Settings
                </NavLink>
              </li> */}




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
          <Route path="categories" element={<Categories />} />
          <Route path="purchase" element={<Purchase />} />
          <Route path="addpurchase" element={<AddPurchase />} />
          <Route path="products" element={<Products />} />
          <Route path="addproduct" element={<AddProduct />} />
          <Route path="sales" element={<Sales />} />
          <Route path="addsales" element={<AddSales />} />
          <Route path="supplier" element={<Supplier />} />
          <Route path="addsupplier" element={<AddSupplier />} />
          <Route path="user" element={<Users />} />
          <Route path="adduser" element={<AddUser />} />
          <Route path="salereport" element={<SaleReport />} />
          <Route path="purchasereport" element={<PurchaseReport />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}

