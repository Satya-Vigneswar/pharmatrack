import { useEffect, useState } from "react"
import { useNavigate} from "react-router-dom"
export default function Supplier() {
    const [suppliers,setSuppliers] = useState([]);
    const navigate = useNavigate();
    // const API_BASE = "http://localhost:8000";
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
    const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

    
    useEffect(()=>{
        fetchSuppliers();
    },[]);

    async function fetchSuppliers (){
      try{
        const res = await fetch(`${API_BASE}/supplier/supplier/`);
        const data = await res.json();
        setSuppliers(data);
      }catch(err){
        console.log("error fetching Suppliers:",err);
      }
    }
    
    async function handleDelete(id){
    if(!window.confirm("Are you sure?")) return;
    try{
      const res = await fetch(`${API_BASE}/supplier/supplier/${id}/`,{method:"DELETE"});
      if(res.ok){
        await fetchSuppliers();
        alert("supplier deleted");
      }else{
        alert("Failed to delete");
      }
    }catch(err){
      console.log(err);
      alert("unexpected error");
    }
}
    return (
        <div style={{ padding: 20 }}>
            <nav className="navbar px-3 mb-2 flex flex-wrap items-center justify-between gap-2 ps-0">
                <h3 className="fw-semibold">Supplier</h3>
                <button className="btn btn-success text-white px-3 py-2 fw-medium"
                onClick={()=>navigate("/admin/dashboard/addsupplier")}>+ Add New</button>
            </nav>

            <p className="mb-3">Dashboard / Supplier</p>

            {/* Responsive Table Wrapper */}
            <div className="overflow-x-auto w-full">
                <table className="table table-success table-striped ">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Company</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {suppliers.length === 0?(
                            <tr>
                                <td colSpan={7}>No suppliers</td>
                            </tr>
                        ) : (
                            suppliers.map((s,i)=>(  
                                <tr key={s.id}>
                                   <td>{s.product}</td>
                                   <td>{s.name}</td>
                                   <td>{s.phone}</td>
                                   <td>{s.email}</td>
                                   <td>{s.address}</td>
                                   <td>{s.company}</td>
                                   <td><button key={s.id} onClick={()=>handleDelete(s.id)} className="btn btn-danger">Delete</button></td>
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