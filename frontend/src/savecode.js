{/* <div class="container-fluid row">
        <div class="col-2">hello</div>
        <div class="col-8">hey</div>
      </div> */}
      
{/* categories */}
// import { useState,useEffect } from "react"
// export default function Categories() {

// const [category,setCategory] = useState({category:""});
// const [showCategory,setshowCategory] = useState([]);
// const [showmodel, setshowmodel] = useState(false);
// const [isOpen,setIsOpen] = useState(true);

// useEffect(()=>{
//   fetch('http://localhost:8000/purchase/category/')
//   .then((res)=>res.json())
//   .then((data)=>setshowCategory(data))
// },[]);

// const handleSave = () => { 
//   if (category.trim() === "") {
//     alert("Enter a category name");
//     return;
//   }
//   alert(`Category "${category}" added!`);
//   setCategory("");
//   setshowmodel(false);
// };

// async function handleSubmit(e) {
//     e.preventDefualt
// }

// return (
//   <div>
//     <nav className="navbar justify-content-between px-3">
//       <div className="d-flex align-items-center">
//         <h3 className="m-0 fw-semibold">Categories</h3>
//       </div>
//       <div className="d-flex align-items-center">
//         <button
//           onClick={() => {
//             setshowmodel(true);
//           }}
//           className="btn btn-success text-white px-4 py-2 shadow-sm fw-medium"
//         >
//           + Add Category
//         </button>
//       </div>
//     </nav>

//     {showmodel && (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//         <div className="bg-white rounded-xl shadow-lg w-96 p-6 relative">
//           <h2 className="text-xl font-semibold mb-4 text-center">Add Category</h2>

//           <input
//             type="text"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             placeholder="Enter category name..."
//             className="form-control mb-4 border-2 border-gray-200 focus:border-success focus:ring-0 rounded-lg px-3 py-2 transition duration-200"
//           />

//           <div className="d-flex justify-content-end gap-2">
//             <button
//               onClick={() => setshowmodel(false)}
//               className="btn btn-light border px-4 py-2 rounded-lg"
//             >
//               Cancel
//             </button>
//             <form onSubmit={handleSubmit}>
//                <button
//                   type="submit"
//                   onClick={handleSave}
//                   className="btn btn-success text-white px-4 py-2 rounded-lg shadow-sm">Save</button>
//             </form>
            
//           </div>
//         </div>
//       </div>
//     )}

//       <small>Dashboard / Categories</small>

//       <table className="table table-success table-striped mt-3 text-center">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Created Date</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {showCategory.length === 0?(<tr><td colSpan={3}>No Categories</td></tr>):
//           (showCategory.map((c,i)=>(
//             <tr key={c.id}>
//               <td>{c.category}</td>
//               {/* <td> {new Date(c.created_at).toLocaleString()}</td> */}
//               <td>{new Date(c.created_at).toLocaleDateString()}</td>
//               <td>hello</td>
//             </tr>
//           ))
//           )}
//           <tr>
//             <td>1</td>
//             <td>2</td>
//             <td>3</td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   )
// }
