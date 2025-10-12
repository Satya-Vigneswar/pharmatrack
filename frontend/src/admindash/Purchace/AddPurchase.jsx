import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
export default function AddPurchase() {
   const [suppliers, setSuppliers] = useState([]);
   const [categories, setCategories] = useState([]);
   const [form, setForm] = useState({ medicineName: "", category: "", supplier: "", costPrice: "", quantity: "", expiryDate: "" })
   const [image,setImage] = useState(null);
   const API_BASE = "http://localhost:8000";
   const Navigate = useNavigate();  

useEffect(()=>{
   fetchCategories();
   fetchSuppliers();
},[])

   async function fetchSuppliers() {
      try {
         const res = await fetch(`${API_BASE}/supplier/supplier/`);
         const data = await res.json();
         setSuppliers(data);
      } catch (err) {
         console.log("error fetching suppliers", err);
      }
   }

   async function fetchCategories() {
      try {
         const res = await fetch(`${API_BASE}/purchase/category/`);
         const data = await res.json();
         setCategories(data);
      } catch (err) {
         console.log("error fetching categories", err);
      }
   }

   function handleChange(e) {
      setForm({ ...form, [e.target.id]: e.target.value });
   }

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

   {/* actual handle submit */}
   // async function handleSubmit(e) {
   //    e.preventDefault();
   //    try {
   //       const res = await fetch(`${API_BASE}/purchase/purchase/`, {
   //          method: "POST",
   //          headers: { "content-type": "application/json" },
   //          body: JSON.stringify(form),
   //       })
   //       if (res.ok) {
   //          setForm({ medicineName: "", category: "", supplier: "", costPrice: "", quantity: "", expiryDate: "", medicineImage: "" })
   //          Navigate("/admin/dashboard/purchase")
   //       } else {
   //          alert("Failed to add");
   //       }
   //    } catch (err) {
   //       console.log(err);
   //       alert("Error adding purchase");
   //    }
   // }

   const handleSubmit = async (e) => {
    e.preventDefault();

    // Create FormData
    const formData = new FormData();
    for (let key in form) {
      formData.append(key, form[key]);
    }
    if (image) {
      formData.append("medicineImage", image);
    }

    try {
      const res = await fetch(`${API_BASE}/purchase/purchase/`, {
        method: "POST",
        body: formData, // no JSON.stringify here
      });

      if (res.ok) {
        setForm({
          medicineName: "",
          category: "",
          supplier: "",
          costPrice: "",
          quantity: "",
          expiryDate: "",
        });
        setImage(null);
        alert("Purchase added!");
        Navigate("/admin/dashboard/purchase");
      } else {
        alert("Failed to add");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding purchase");
    }
  };

   return (
      <div style={{ padding: 20 }}>
         <h4 className="fw-medium">Add Purchase</h4>
         <p>Dashboard / Add Purchase</p>

         <div className="bg-secondary p-4 rounded">
            <form onSubmit={handleSubmit}>
               <div className="row g-3">
                  <div className="col-12 col-md-6">
                     <label htmlFor="medicineName" className="form-label text-white">Medicine Name</label>
                     <input id="medicineName" type="text" className="form-control" value={form.medicineName} onChange={handleChange} required />
                  </div>

                  <div className="col-12 col-md-6">
                     <label htmlFor="category" className="form-label text-white">Category</label>
                     <select id="category" name="category" className="form-control" value={form.category} onChange={handleChange} required>
                        <option value="">Select an option</option>
                        {categories.length === 0 ? (
                           <option value="">No categories</option>
                        ) : (
                           categories.map((c) => (
                              <option key={c.id} value={c.id}>
                                 {c.category}
                              </option>
                           ))
                        )}
                     </select>
                  </div>

                  <div className="col-12 col-md-6">
                     <label htmlFor="supplier" className="form-label text-white">Supplier</label>
                     {/* <input id="supplier" type="text" className="form-control" value={form.supplier} onChange={handleChange} /> */}
                     <select id="supplier" name="supplier" className="form-control" value={form.supplier} onChange={handleChange} required>
                        <option value="">Select an option</option>
                         {suppliers.length === 0 ? (
                           <option value="">No Suppliers</option>
                         ):(
                           suppliers.map((s) => (
                              <option key={s.id} value={s.id}>
                                 {s.name}
                              </option>
                           ))
                         )}
                     </select>
                  </div>

                  <div className="col-12 col-md-6">
                     <label htmlFor="costPrice" className="form-label text-white">Cost Price</label>
                     <input id="costPrice" type="text" className="form-control" value={form.costPrice} onChange={handleChange} required/>
                  </div>
                  <div className="col-12 col-md-6">
                     <label htmlFor="quantity" className="form-label text-white">Quantity</label>
                     <input id="quantity" type="text" className="form-control" value={form.quantity} onChange={handleChange} required/>
                  </div>
                  <div className="col-12 col-md-6">
                     <label htmlFor="expiryDate" className="form-label text-white">Expiry Date</label>
                     <input id="expiryDate" type="date" className="form-control" value={form.expiryDate} onChange={handleChange} required/>
                  </div>
                  <div className="col-12 col-md-6">
                     <label htmlFor="medicineImage" className="form-label text-white">Medicine Image</label>
                     <input id="medicineImage" type="file" className="form-control" onChange={handleImageChange} />
                  </div>
                  <div className="text-center"><button type="submit" className="btn btn-success px-5 py-2 rounded-3  fw-medium">Submit</button></div>
               </div>
            </form>
         </div>
      </div>
   )
}