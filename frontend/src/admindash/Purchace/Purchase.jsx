import { useState } from "react";
import { useNavigate } from "react-router-dom"
export default function Purchase() {
const [suppliers,setSuppliers] = useState([]);
const navigate = useNavigate();
const API_BASE = "http://localhost:8000";



  return (
    <div style={{padding:20}}>
      <nav className="navbar ">
        <h3 className="fw-semibold">Purchase</h3>
        <button onClick={()=>navigate("/admin/dashboard/addpurchase ")} className="btn btn-success px-4 py-2 fw-medium">+ Add New</button>
      </nav>
      <p>Dashboard / Purchase</p>

      <div className="overflow-x-auto">
         <table className="table table-success table-striped">
        <thead>
          <tr>
            <th>Medicine Name</th>
            <th>Categories</th>
            <th>Supplier</th>
            <th>Purchase Cost</th>
            <th>Quantity</th>
            <th>Expiry Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0</td>
            <td>0</td>
            <td>0</td>
            <td>0</td>
            <td>0</td>
            <td>0</td>
            <td>0</td>
          </tr>
        </tbody>
      </table>


      </div>
          </div>
  )
}
