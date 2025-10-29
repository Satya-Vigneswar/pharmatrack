import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function AddSupplier() {
    // const API_BASE = "http://localhost:8000";
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
    const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

    const [form,setForm] = useState({name:"",email:"",phone:"",company:"",address:"",product:"",comment:""})
    const navigate = useNavigate();

    async function handleSubmit(e){
       e.preventDefault();
       try{
        const res = await fetch(`${API_BASE}/supplier/supplier/`,{
            method:"POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(form),
        })
        if (res.ok){
            setForm({name:"",email:"",phone:"",company:"",address:"",comment:""});
            navigate("/admin/dashboard/supplier");
        }else{
            alert("Failed to add ");
        }
       }catch(err){
        console.log(err);
        alert("Error adding category");
       }
    }
    
    function handleChange(e){
       setForm({...form,[e.target.id]:e.target.value});
    }


    return (
        <div style={{ padding: 20 }}>
            <h4 className="fw-medium">Add Supplier</h4>
            <p>Dashboard / Add Supplier</p>
            {/* <div className="bg-primary">
              <form>
                <label for="name">Name</label>
                <input id="name" className="display-block col-12 col-md-6 col-lg-6" type="text" />
                <label for="email">Email</label>
                <input id="email" className="display-block col-12 col-md-6 col-lg-6" type="text" /><br/>
                <label for="phone">Phone</label>
                <input id="phone" className="display-block col-12 col-md-6 col-lg-6" type="text" />
                <label for="company">Company</label>
                <input id="company" className="display-block col-12 col-md-6 col-lg-6" type="text" /><br/>
                <label for="address">Address</label>
                <input id="address" className="display-block col-12 col-md-6 col-lg-6" type="text" />
                <label for="product">Product</label>
                <input id="product" className="display-block col-12 col-md-6 col-lg-6" type="text" /><br/>
                <label for="comment">Comment</label>
                <input id="comment" className="display-block col-12" type="text" />
              </form>
            </div> */}
            <div className="bg-secondary p-4 rounded">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        {/* Row 1 */}
                        <div className="col-12 col-md-6">
                            <label htmlFor="name" className="form-label text-white ">Name</label>
                            <input id="name" type="text" className="form-control" value={form.name} onChange={handleChange} />
                        </div>
                        <div className="col-12 col-md-6">
                            <label htmlFor="email" className="form-label text-white">Email</label>
                            <input id="email" type="text" className="form-control" value={form.email} onChange={handleChange} />
                        </div>

                        {/* Row 2 */}
                        <div className="col-12 col-md-6">
                            <label htmlFor="phone" className="form-label text-white">Phone</label>
                            <input id="phone" type="number" className="form-control" value={form.phone} onChange={handleChange} />
                        </div>
                        <div className="col-12 col-md-6">
                            <label htmlFor="company" className="form-label text-white">Company</label>
                            <input id="company" type="text" className="form-control" value={form.company} onChange={handleChange} />
                        </div>

                        {/* Row 3 */}
                        <div className="col-12 col-md-6">
                            <label htmlFor="address" className="form-label text-white">Address</label>
                            <input id="address" type="text" className="form-control" value={form.address} onChange={handleChange} />
                        </div>
                        <div className="col-12 col-md-6">
                            <label htmlFor="product" className="form-label text-white">Product</label>
                            <input id="product" type="text" className="form-control" value={form.product} onChange={handleChange} />
                        </div>

                        {/* Comment (full width) */}
                        <div className="col-12">
                            <label htmlFor="comment" className="form-label text-white">Comment</label>
                            <textarea
                                id="comment"
                                className="form-control"
                                rows="4"
                                placeholder="Enter your comment..."
                                value={form.comment}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="text-center"><button type="submit" className="btn btn-success px-5 py-2 rounded-3 fw-medium">Submit</button></div>
                    </div>
                </form>
            </div>

        </div>
    )
}