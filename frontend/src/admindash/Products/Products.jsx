import { useNavigate } from "react-router-dom"
import { useEffect,useState } from "react";

export default function Products() {
  const [products,setProducts] = useState([]);
  const Navigate = useNavigate();
  // const API_BASE = 'http://localhost:8000';
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
  const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

useEffect(()=>{
  fetchProducts();
},[])

async function fetchProducts(){
  try{
    const res = await fetch(`${API_BASE}/product/product/`);
    const data = await res.json();
    setProducts(data);
  }catch(err){
    console.log("error fetching products",err);
  }
}

async function handleDelete(id){
    if(!window.confirm("Are you sure?")) return;
    try{
      const res = await fetch(`${API_BASE}/product/product/${id}/`,{method:"DELETE"});
      if(res.ok){
        await fetchProducts();
        alert("Product Delteted")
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
        <h4 className="fw-semibold">Products</h4>
        <button onClick={()=>Navigate('/admin/dashboard/addproduct')} className="btn btn-success px-4 py-2 fw-medium">+ Add New</button>
      </nav>
      <p>Dashboard / Products</p>

      <div>
        <table className="table table-success table-striped">
          <thead>
            <tr>
              <td>Product Name</td>
              <td>Category</td>
              <td>Price</td>
              <td>Quantity</td>
              <td>Discount</td>
              <td>Expiry Date</td>
              <td>Actions</td>
            </tr>
          </thead>
          <tbody>
            {products.length === 0?(
              <tr>
                <td colSpan={7}>No Products</td>
              </tr>
            ):(
              products.map((p,i)=>(
                <tr key={p.id}>
                  <td>{p.product_name}</td>
                  <td>{p.category}</td>
                  <td>{p.sellingPrice}</td>
                  <td>{p.product_details.quantity}</td>
                  <td>{p.sellingPrice}</td>
                  <td>{p.product_details.expiryDate}</td>
                  <td><button key={p.id} onClick={()=>handleDelete(p.id)} className="btn btn-danger">Delete</button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}