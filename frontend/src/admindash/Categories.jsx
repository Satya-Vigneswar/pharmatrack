import { useState,useEffect } from "react"
export default function Categories() {

const [category,setCategory] = useState([]);

useEffect(()=>{
  fetch('http://localhost:8000/purchase/category/')
  .then((res)=>res.json())
  .then((data)=>setCategory(data))
},[]);
  return (
    <div>
      <nav className="navbar">
        <div className="d-flex align-items-center">
           <h3>Categories</h3>
           
        </div>
        <div className="d-flex align-items-center">
            <button className="btn btn-success text-white">Add Category</button>
        </div>
      </nav>
      <small>Dashboard / Categories</small>
      <table className="table table-success table-striped mt-3 text-center">
        <thead>
          <tr>
            <th>Name</th>
            <th>Created Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {category.length === 0?(<tr><td colSpan={3}>No Categories</td></tr>):
          (category.map((c,i)=>(
            <tr key={c.id}>
              <td>{c.category}</td>
              {/* <td> {new Date(c.created_at).toLocaleString()}</td> */}
              <td>{new Date(c.created_at).toLocaleDateString()}</td>
              <td>hello</td>
            </tr>
          ))
          )}
          <tr>
            <td>1</td>
            <td>2</td>
            <td>3</td>
          </tr>
        </tbody>
      </table>
      

    </div>
  )
}