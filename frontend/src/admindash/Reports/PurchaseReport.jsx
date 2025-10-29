import { useState } from "react"
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function PurchaseReport() {
    const [showModal, setShowModal] = useState(false);
    const [showModal1,setShowModal1] = useState(false);
    // const [form, setForm] = useState({ fromDate: "", toDate: "" });
    const [fromDate,setFromDate] = useState("");
    const [toDate,setToDate] = useState("");
    const [purchaseData,setPurchaseData] = useState([]);
    // const API_BASE = 'http://127.0.0.1:8000';
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
    const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';




function generatePDF() {
    const input = document.getElementById('purchase-table'); // your table wrapper
    html2canvas(input).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('purchase_report.pdf');
    });
}

    // function handleChange(e) {
    //     setForm({ ...form, [e.target.name]: e.target.value });
    // }

    async function handleSubmit(e) {
        e.preventDefault();
        try{
          const res = await axios.get(`${API_BASE}/purchase/purchase/purchase-list/`,{
            params: {from_date: fromDate,to_date: toDate}})
          if(res.status === 200 || res.status === 201){
            setPurchaseData(res.data);
            setShowModal(false);
            setShowModal1(true);
          }else{
            alert("cannot fetch Purchases")
          }
        }catch(err){
            alert("error while fetching!")
           console.log("error getting purchases",err);
        }
    }

    return (
        <div style={{ padding: 20 }}>
            <nav className="navbar">
                <h3 className="fw-semibold">Purchase Report</h3>
                <button onClick={() => setShowModal(true)} className="btn btn-success text-white py-2 px-4 rounded fw-medium">Generate Report</button>
            </nav>
            <p className="fw-medium">Dashboard / Purchase Report</p>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="p-4 bg-white rounded-xl shadow-lg w-96 p-6 relative">
                        <h2 className="text-xl font-semibold mb-4 text-center">
                            Generate Dates
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <div className="col-12 col-md-6">
                                    <input
                                        name="fromDate"
                                        type="date"
                                        onChange={(e)=>setFromDate(e.target.value)}
                                        className="form-control mb-4 border-2 border-gray-200 focus:border-success focus:ring-0 rounded-lg px-3 py-2 transition duration-200"
                                        required
                                    />
                                </div>
                                <div className="col-12 col-md-6">
                                    <input
                                        name="toDate"
                                        type="date"
                                        onChange={(e)=>setToDate(e.target.value)}
                                        className="form-control mb-4 border-2 border-gray-200 focus:border-success focus:ring-0 rounded-lg px-3 py-2 transition duration-200"
                                        required
                                    />
                                </div>

                            </div>


                            <div className="d-flex justify-content-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="btn btn-light border px-4 py-2 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-success text-white px-4 py-2 rounded-lg shadow-sm"
                                    disabled={!fromDate || !toDate}
                                >
                                    Generate
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showModal1 &&(
                <div>
                    <button className="btn btn-success py-2 px-4 rounded fw-semibold mb-3" onClick={generatePDF}>Generate pdf</button>
                    <table id="purchase-table" className="table table-striped table-success">
                    <thead>
                        <tr>
                          <td>Medicine Name</td>
                          <td>Category</td>
                          <td>Supplier</td>
                          <td>Cost Price</td>
                          <td>Quantity</td>
                          <td>Expiry Date</td>
                        </tr>
                    </thead>
                    <tbody>
                        {purchaseData.length === 0?(
                            <tr>
                                <td colSpan={4}>No Purchases</td>
                            </tr>
                        ):(
                            purchaseData.map((p,i)=>(
                                <tr key={p.id}>
                                    <td>{p.medicineName}</td>
                                    <td>{p.category_name}</td>
                                    <td>{p.supplier_name}</td>
                                    <td>{p.costPrice}</td>
                                    <td>{p.quantity}</td>
                                    <td>{p.expiryDate}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
                </div>
                
            )}

            

        </div>
    )
}