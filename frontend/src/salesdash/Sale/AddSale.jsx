import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddSales() {
    const [form, setForm] = useState({ product: "", quantity: "" });
    const [TotalPrice, setTotalPrice] = useState('');
    const [products, setProducts] = useState([]);
    const [sellingPrice, setSellingPrice] = useState(0);
    // const API_BASE = 'http://localhost:8000';
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
    const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

    const Navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, [])

    async function fetchProducts() {
        try {
            const res = await fetch(`${API_BASE}/product/product/`);
            const data = await res.json();
            setProducts(data);
        } catch (err) {
            console.log("error fetching products", err);
        }
    }

    function handleChange(e) {
        const { id, value } = e.target;
        setForm({ ...form, [id]: value });

        if (id === "product") {
            const selectedProduct = products.find(p => p.id === parseInt(value));
            setSellingPrice(selectedProduct ? selectedProduct.sellingPrice : 0);
        }
        if (id === "quantity") {
            setTotalPrice(sellingPrice * value);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const total = sellingPrice * form.quantity;
        const payload = {
            ...form,
            TotalPrice: total
        };
        try {
            const res = await fetch(`${API_BASE}/sales/sales/`, {
                method: 'POST',
                headers: { "content-type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (res.ok) {
                setForm({ product: "", quantity: "" });
                alert("sale added!");
                Navigate('/sales/dashboard/sales');
            } else {
                alert("Failed to add");
            }
        } catch (err) {
            console.log(err);
            alert("Error adding sale");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h4 className="fw-medium">Add Sales</h4>
            <p>Dashboard / Add Sales</p>

            <div className="bg-secondary p-4 rounded">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-12 col-md-12">
                            <label htmlFor="product" className="form-label text-white">Product</label>
                            {/* <input htmlFor="product" className="form-control" type="text" value={form.product} onChange={handleChange} required /> */}
                            <select id="product" className="form-control" type="text" value={form.product} onChange={handleChange} required>
                                <option value="">Select an option</option>
                                {products.length === 0 ? (
                                    <option>No products</option>
                                ) : (
                                    products.map((p) => (
                                        <option key={p.id} value={p.id}>
                                            {p.product_name}
                                        </option>
                                    ))
                                )}
                            </select>
                        </div>
                        <div className="col-12 col-md-12">
                            <label htmlFor="quantity" className="form-label text-white">Quantity</label>
                            <input id="quantity" className="form-control" type="number" value={form.quantity} onChange={handleChange} required />
                        </div>
                        <div className="text-center"><button type="submit" className="btn btn-success rounded px-5 py-2">Submit</button></div>
                    </div>
                </form>
            </div>
        </div>
    )
}