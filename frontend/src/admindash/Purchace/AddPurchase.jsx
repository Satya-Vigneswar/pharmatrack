import { useEffect,useState } from "react"

export default function AddPurchase() {
  const [suppliers,setSuppliers] = useState([]);
  const [categories,setCategories] = useState([]);

  async function fetchSuppliers(){
  try{
     const res = await fetch(`${API_BASE}/supplier/supplier/`);
     const data = await res.json();
     setSuppliers(data);
  }catch(err){
     console.log("error fetching suppliers",err);
  }
 }
 

  return (
    <div>
      <h4>Add Purchase</h4>

    </div>
  )
}