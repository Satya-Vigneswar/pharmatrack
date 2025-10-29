import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
export default function AddProduct() {
  const [form,setForm] = useState({product:"",sellingPrice:"",margin:"",description:""});
  const [purchases,setPurchases] = useState([]);
  // const API_BASE = 'http://localhost:8000';
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
    const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

  const Navigate = useNavigate();

useEffect(()=>{
  fetchPurchases();
},[])

async function fetchPurchases(){
    try{
      const res = await fetch(`${API_BASE}/purchase/purchase/`);
      const data = await res.json();
      setPurchases(data);
    }catch(err){
      console.log("Error fetching purchases",err);
    }
}

async function handleSubmit(e){
   e.preventDefault();
   try{ 
     const res = await fetch(`${API_BASE}/product/product/`,{
      method:'POST',
      headers:{"content-type":"application/json"},
      body: JSON.stringify(form),
     })
     if(res.ok){
      setForm({product:"",sellingPrice:"",margin:"",description:""});
      alert("product added!")
      Navigate("/admin/dashboard/products");
     }else{
      alert("Falied to add");
     }
   }catch(err){
      console.log(err);
      alert("Error adding products");
   }
}

  function handleChange(e){
    setForm({...form,[e.target.id]:e.target.value});
  }

  return (
    <div style={{padding:20}}>
      <h4 className="fw-medium">Add Product</h4>
      <p>Dashboard / Add Product</p>

      <div className="bg-secondary p-4 rounded">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">

             <div className="col-12 col-md-12">
              <label htmlFor="product" className="form-label text-white">Product</label>
              {/* <input id="product" type="text" className="form-control" value={form.product} onChange={handleChange} required /> */}
              <select id="product" className="form-control" value={form.product} onChange={handleChange} required>
                <option value="">Select an option</option>
                {purchases.length === 0?(
                  <option>No Purchases</option>
                ):(
                  purchases.map((p)=>(
                    <option key={p.id} value={p.id}>
                      {p.medicineName}
                    </option>
                  )) 
                )}
              </select>
             </div>

             <div className="col-12 col-md-6">
              <label htmlFor="sellingPrice" className="form-label text-white">Selling Price</label>
              <input id="sellingPrice" type="text" className="form-control" value={form.sellingPrice} onChange={handleChange} required />
             </div>
             <div className="col-12 col-md-6">
              <label htmlFor="margin" className="form-label text-white">Margin</label>
              <input id="margin" type="text" className="form-control" value={form.margin} onChange={handleChange} required />
             </div>
             <div className="col-12 col-md-12">
              <label htmlFor="description" className="form-label text-white">Description</label>
              {/* <input id="description" type="text" className="form-control" value={form.description} onChange={handleChange} required /> */}
              <textarea id="description" rows="4" className="form-control" value={form.description} onChange={handleChange} />
             </div>
             <div className="text-center"><button className="btn btn-success px-5 py-2 rounded-3 fw-medium" type="submit">Submit</button></div>
          </div>
        </form>
      </div>
    </div>
  )
} 