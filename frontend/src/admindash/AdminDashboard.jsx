import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import Categories from "./Categories";
import Purchase from "./Purchace/Purchase";
import AddPurchase from "./Purchace/AddPurchase";
import Products from "./Products/Products";
import AddProduct from "./Products/AddProduct";
import { NavLink } from "react-router-dom";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);//sidebar toggle
  const [openPurchase, setOpenPurchase] = useState(false);
  const [openProduct,setOpenProduct] = useState(false);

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

  const handlepurchase = (e) => {
    const value = e.target.value;
    if (value) {
      navigate(value);
    }
  }

  const handleproduct = (e) => {
    const value = e.target.value;
    if (value) {
      navigate(value);
    }
  }

  return (
    <div>
      <nav className="navbar bg-body-tertiary fixed-top p-3 border-bottom" style={{ zIndex: 2000 }}>
        <div className="d-flex align-items-center">
          {/* <h5 className="m-0 me-3">PHARMACY</h5> */}
          <img src="/images/navlogo.png" style={{ width: "185px", height: "35px" }} className="p-1"></img>
          <button onClick={toggleSidebar} className="btn btn-sm btn-outline-secondary">☰</button>
        </div>
        <div className="ms-auto d-flex align-items-center gap-2">
          <a href="#"><i className="fa-solid fa-bell"></i></a>
          <button onClick={handlelogout} className="btn btn-sm btn-outline-danger">Logout</button>
        </div>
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

          {/* <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasLabel">Menu</h5>
          </div>
          <div className="offcanvas-body">
            <ul className="list-unstyled text-decoration-none">
              <li><Link to="/admin/dashboard" className="text-decoration-none d-block py-2">Dashboard</Link></li>
              <li><Link to="/admin/dashboard/categories" className="text-decoration-none d-block py-2">Categories</Link></li>
              <li>
                <label for="purchase-select">Purchase:</label>
                  <select className="py-2" id="purchase-select" onChange={handlepurchase}>
                      <option value="">Select option</option>
                      <option value="/admin/dashboard/purchase">Purchase</option>
                      <option value="/admin/dashboard/addpurchase">Add Purchase</option>
                  </select>
              </li><br/>
              <li>
                <label for="product-select">Products:</label>
                 <select className="py-2" id="product-selcet" onChange={handleproduct}>
                    <option value="">Select option</option>
                    <option value="/admin/dashboard/products">Products</option>
                    <option value="/admin/dashboard/addproduct">Add Product</option>
                 </select>
              </li>
            </ul>
          </div> */}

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
              {/* <li className="mb-2">
                <NavLink
                  to="/admin/dashboard/categories"
                  className={({ isActive }) =>
                    `nav-item d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-tags me-2"></i> Categories
                </NavLink>
              </li> */}

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenPurchase(!openPurchase)} style={{ cursor: "pointer" }}>
                  <i className="bi bi-cart4 me-2"></i> Purchase <i className={`bi ms-auto ${openPurchase ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                </div>
                {openPurchase && (
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/purchase" 
                    className={({ isActive})=>`nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 mb-1 ${isActive? "bg-primary text-white" :"text-dark"}`}>View Purchase</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addpurchase" 
                    className={({isActive})=>`nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Add Purchase</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenProduct(!openProduct)} style={{cursor:"pointer"}}>
                  <i className="bi bi-box-seam me-2"></i>Products <i className={`bi ms-auto ${openProduct? "bi-chevron-up":"bi-chevron-down"}`}></i>
                </div>
                {openProduct &&(
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/products" 
                    className={({ isActive})=>`nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 mb-1 ${isActive? "bg-primary text-white" :"text-dark"}`}>Products</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addproduct" 
                    className={({ isActive})=>`nav-item rounded text-decoration-none text-dark d-block ps-1 py-1 ${isActive? "bg-primary text-white" :"text-dark"}`}>Add Products</NavLink></li>
                  </ul>
                )}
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
          <Route path="categories" element={<Categories />} />
          <Route path="purchase" element={<Purchase />} />
          <Route path="addpurchase" element={<AddPurchase />} />
          <Route path="products" element={<Products />} />
          <Route path="addproduct" element={<AddProduct />} />
        </Routes>
      </main>
    </div>
  );
}

