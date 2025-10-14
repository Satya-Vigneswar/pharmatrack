import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"

export default function Purchase() {
const [purchases,setPurchases] = useState([]);
const navigate = useNavigate();
// const API_BASE = "http://localhost:8000";
const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com/';

useEffect(()=>{
  fetchPurchases();
},[]) 

async function fetchPurchases(){
  try{
    const res = await fetch(`${API_BASE}/purchase/purchase/`);
    const data = await res.json();
    setPurchases(data);
  }catch(err){
    console.log("error fetching purchases",err);
  }
}


  return (
    <div style={{padding:20}}>
      <nav className="navbar ">
        <h3 className="fw-semibold">Purchase</h3>
        <button onClick={()=>navigate("/admin/dashboard/addpurchase")} className="btn btn-success px-4 py-2 fw-medium">+ Add New</button>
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
          {purchases.length === 0?(
              <tr>
                <td colSpan={7}>No purchases</td>
              </tr>
          ):(
            purchases.map((p,i)=>(
              <tr key={p.id}>
                <td>{p.medicineName}</td>
                <td>{p.category_name}</td>
                <td>{p.supplier_name}</td>
                <td>{p.costPrice}</td>
                <td>{p.quantity}</td>
                <td>{p.expiryDate}</td>
                <td>Actions</td>
              </tr>
            ))
          )
        }
        </tbody>
      </table>


      </div>
          </div>
  )
}
