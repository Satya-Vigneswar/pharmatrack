import { useEffect, useState } from "react";

export default function Dashboard() {

  const [user, setUser] = useState({});
  const [users, setUsers] = useState([]);
  const [category, setCategories] = useState([]);
  const [todaySales, setTodaySales] = useState({});
  const [expires, setExpires] = useState({});
  const [profile, setProfile] = useState(null);
  const API_BASE = `http://127.0.0.1:8000`;
  // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';

  useEffect(() => {
    fetchProfile();
    fetchUsers();
    fetchCategories();
    fetchExpires();
    fetchUsers1();
    fetchSales();
  }, [])

  async function fetchCategories() {
    try {
      const res = await fetch(`${API_BASE}/purchase/category/`);
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.log('error fetching categories', err);
    }
  }

  async function fetchUsers() {
    try {
      const res = await fetch(`${API_BASE}/RegisterAdmin/me/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch user");
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchUsers1() {
    try {
      const res = await fetch(`${API_BASE}/RegisterAdmin/register/displayUsers/`);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.log("Error fetching Users", err);
    }
  }

  async function fetchExpires() {
    try {
      const res = await fetch(`${API_BASE}/purchase/purchase/expired/`);
      const data = await res.json();
      setExpires(data);
    } catch (err) {
      console.log("Error fetching Purchases", err);
    }
  }

  async function fetchSales() {
    try {
      const res = await fetch(`${API_BASE}/sales/sales/today-sales/`);
      const data = await res.json();
      setTodaySales(data);
    } catch (err) {
      console.log("Error fetching Sales", err);
    }
  }

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("access"); // Using correct token key
      const res = await fetch(`${API_BASE}/RegisterAdmin/my-profile/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        console.log('Profile data received:', data);
        setProfile(data);
      } else {
        console.error('Failed to fetch profile:', res.status);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  return (
    <div>
      {/* <h1>{`welcome ${user.Username}`}</h1> */}
      <h1>{user.username ? `Welcome ${user.username}!` : "Loading..."}</h1>
      <p>Dashboard</p>

      <section className="row gx-3 gy-3 p-3">
        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/money.jpg" alt="sales logo" style={{ width: "55px", height: "60px" }} />
            <h4>${todaySales?.total_sales || 0}</h4>
          </div>
          <h5 className="mt-4">Today's Sales</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3 pt-0" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/windows.png" alt="category logo" style={{ width: "85px", height: "90px" }} />
            <h4>{category.length}</h4>
          </div>
          <h5 className="mt-2">Available Categories</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/folder.png" alt="medicine logo" style={{ width: "65px", height: "70px" }} />
            <h4>{expires?.expired_count || 0}</h4>
          </div>
          <h5 className="mt-2">Expired Medicines</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/user.png" alt="user logo" style={{ width: "65px", height: "70px" }} />
            <h4>{users.length}</h4>
          </div>
          <h5 className="mt-2">System Users</h5>
        </div>
      </section>

      <section className="row align-items-center gap-3 p-3">
        <div className="col-12 col-md-12 col-lg-8">
          <table className="table table-success table-striped">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Quality</th>
                <th>Total Price</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="col-12 col-md-12 col-lg-3">
          <img src="/images/pharmaregister.jpg" style={{ width: "320px", height: "300px" }}></img>
        </div>
      </section>


      {profile?.profile_picture ? (
        <img src={`${API_BASE}${profile.profile_picture}`} alt="Profile" width="150" />
      ) : (
        <p>No profile picture</p>
      )}


    </div>
  );
}