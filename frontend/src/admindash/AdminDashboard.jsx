import { useState } from "react";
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
import { NavLink } from "react-router-dom";

export default function AdminDashboard() {
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);//sidebar toggle
  const [openPurchase, setOpenPurchase] = useState(false);
  const [openProduct,setOpenProduct] = useState(false);
  const [openSales,setOpenSales] = useState(false);
  const [openSupplier,setOpenSupplier] = useState(false);
  const [openReport,setOpenReport] = useState(false);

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

  return (
    <div>
      <nav className="navbar bg-body-tertiary fixed-top p-3 border-bottom" style={{ zIndex: 2000 }}>
        <div className="d-flex align-items-center">
          {/* <h5 className="m-0 me-3">PHARMACY</h5> */}
          <img src="/images/navlogo.png" alt="pharma-logo" style={{ width: "185px", height: "35px" }} className="p-1"></img>
          <button onClick={toggleSidebar} className="btn btn-sm btn-outline-secondary">☰</button>
        </div>
        <div className="ms-auto d-flex align-items-center gap-2">
          {/* <a href="#"><i className="fa-solid fa-bell"></i></a> */}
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

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={()=>setOpenSales(!openSales)} style={{cursor:"pointer"}}>
                  <i className="bi bi-basket me-2"></i>Sales <i className={`bi ms-auto ${openSales? "bi-chevron-up":"bi-chevron-down"}`}></i>
                </div>
                {openSales &&(
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/sales"
                    className={({isActive})=>`nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Sales</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addsales"
                    className={({isActive})=>`nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Add Sales</NavLink></li>
                  </ul>
                )}
              </li>
              
              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={()=>setOpenSupplier(!openSupplier)} style={{cursor:"pointer"}}>
                  <i className="bi bi-truck me-1"></i>Supplier<i className={`bi ms-auto ${openSupplier?"bi-chevron-up":"bi-chevron-down"}`}></i>
                </div>
                {openSupplier &&(
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/supplier"
                    className={({isActive})=>`nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Supplier</NavLink></li>
                    <li><NavLink to="/admin/dashboard/addsupplier"
                    className={({isActive})=>`nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Add Supplier</NavLink></li>
                  </ul>
                )}
              </li>

              <li className="mb-3">
                <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={()=>setOpenReport(!openReport)} style={{cursor:"pointer"}}>
                  <i className="bi bi-bar-chart me-1"></i>Reports<i className={`bi ms-auto ${openReport?"bi-chevron-up":"bi-chevron-down"}`}></i>
                </div>
                {openReport &&(
                  <ul className="list-unstyled ms-4 mt-2">
                    <li><NavLink to="/admin/dashboard/salereport"
                    className={({isActive})=>`nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 mb-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Sales Report</NavLink></li>
                    <li><NavLink to="/admin/dashboard/purchasereport"
                    className={({isActive})=>`nav-item d-block rounded text-decoration-none text-dark ps-1 py-1 ${isActive?"bg-primary text-white":"text-dark"}`}>Purchase Report</NavLink></li>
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
          <Route path="sales" element={<Sales/>} />
          <Route path="addsales" element={<AddSales/>}/>
          <Route path="supplier" element={<Supplier/>}/>
          <Route path="addsupplier" element={<AddSupplier/>}/>
          <Route path="user" element={<Users/>}/>
          <Route path="adduser" element={<AddUser/>}/>
          <Route path="salereport" element={<SaleReport/>} />
          <Route path="purchasereport" element={<PurchaseReport/>}/>
        </Routes>
      </main>
    </div>
  );
}

