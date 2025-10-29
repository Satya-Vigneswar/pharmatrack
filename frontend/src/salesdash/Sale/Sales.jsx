import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"

export default function Sales(){
const [sales,setSales] = useState([]);
const Navigate = useNavigate();
// const API_BASE = 'http://localhost:8000';
// const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

useEffect(()=>{
   fetchSales();
},[])

async function fetchSales(){
    try{
      const res = await fetch(`${API_BASE}/sales/sales/`);
      const data = await res.json();
      setSales(data);
    }catch(err){
      console.log('error fetching sales',err);
    }
}

async function handleDelete(id){
    if(!window.confirm("Are you sure?")) return;
    try{
      const res = await fetch(`${API_BASE}/sales/sales/${id}/`,{method:"DELETE"});
      if(res.ok){
        await fetchSales();
        alert("sale deleted");
      }else{
        alert("Failed to delete");
      }
    }catch(err){
      console.log(err);
      alert("unexpected error");
    }
}

    return(
        <div style={{padding:20}}>
            <nav className="navbar">
              <h4 className="fw-semibold">Sales</h4> 
              <button onClick={()=>Navigate('/sales/dashboard/addsales')} className="btn btn-success px-4 py-2 fw-medium">+ Add Sale</button>
            </nav>
            <p>Dashboard / Sales</p>

            <div className="overflow-x-auto">
                <table className="table table-success table-striped">
                    <thead>
                        <tr>
                            <th>Medicine Name</th>
                            <th>Quantity</th>
                            <th>Total Price</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                          {sales.length === 0?(
                            <tr>
                                <td colSpan={5}>No Sales</td>
                            </tr>
                          ):(
                            sales.map((s,i)=>(
                                <tr key={s.id}>
                                    <td>{s.product_name}</td>
                                    <td>{s.quantity}</td>
                                    <td>{s.TotalPrice}</td>
                                    <td>{s.created_at}</td>
                                    <td><button key={s.id} onClick={()=>handleDelete(s.id)} className="btn btn-danger">Delete</button></td>
                                </tr>
                            ))
                          )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}