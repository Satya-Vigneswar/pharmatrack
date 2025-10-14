import { useEffect, useState } from "react";

export default function Dashboard() {

  const [user, setUser] = useState({});
  // const API_BASE = `http://127.0.0.1:8000`;
  const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com/';

  useEffect(() => {
    const getUser = async () => {
        await fetchUsers();
    };
    getUser();
}, [])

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

  return (
    <div>
      {/* <h1>{`welcome ${user.Username}`}</h1> */}
      <h1>{user.username ? `Welcome ${user.username}!` : "Loading..."}</h1>
      <p>Dashboard</p>

      {/* <section className="row align-items-center gap-5 p-3">
        <div className="col-3 display-block bg-white shadow p-3" style={{width:"230px",height:"155px"}}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/money.jpg" style={{width:"55x",height:"60px"}}></img>
            <h4>$0</h4>
          </div>
          <h5 className="mt-4">Total's Sales</h5>
        </div>
        <div className="col-3 display-block bg-white shadow p-2 pt-0" style={{width:"230px",height:"155px"}}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/windows.png" style={{width:"85px",height:"90px"}}></img>
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Available Categories</h5>
        </div>
        <div className="col-3 display-block bg-white shadow p-2" style={{width:"230px",height:"155px"}}>
          <div className="d-flex align-items-center justify-content-between mb-3">
            <img src="/images/folder.png" style={{width:"65px",height:"70px"}}></img>
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Expired Medicines</h5>
        </div>
        <div className="col-3 display-block bg-white shadow p-2" style={{width:"230px",height:"155px"}}>
          <div className="d-flex align-items-center justify-content-between mb-3">
            <img src="/images/user.png" style={{width:"65px",height:"70px"}}></img>
            <h4>0</h4>
          </div>
          <h5 className="mt-2">System Users</h5>
        </div>
      </section> */}
      {/* <section className="row align-items-center gap-3 p-3">
        <div className="col-12 col-sm-6 col-md-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/money.jpg" style={{ width: "55px", height: "60px" }} />
            <h4>$0</h4>
          </div>
          <h5 className="mt-4">Total's Sales</h5>
        </div>

        <div className="col-12 col-sm-6 col-md-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/windows.png" style={{ width: "85px", height: "90px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Available Categories</h5>
        </div>

        <div className="col-12 col-sm-6 col-md-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/folder.png" style={{ width: "65px", height: "70px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Expired Medicines</h5>
        </div>

        <div className="col-12 col-sm-6 col-md-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/user.png" style={{ width: "65px", height: "70px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">System Users</h5>
        </div>
      </section> */}
      {/* <section className="d-flex flex-wrap justify-content-between p-3">
        <div className="bg-white shadow p-3 mb-3" style={{ flex: "0 0 23%", height: "160px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/money.jpg" style={{ width: "55px", height: "60px" }} />
            <h4>$0</h4>
          </div>
          <h5 className="mt-4">Total's Sales</h5>
        </div>

        <div className="bg-white shadow p-3 mb-3 pt-0 ps-2" style={{ flex: "0 0 23%", height: "160px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/windows.png" style={{ width: "85px", height: "90px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Available Categories</h5>
        </div>

        <div className="bg-white shadow p-3 mb-3" style={{ flex: "0 0 23%", height: "160px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/folder.png" style={{ width: "65px", height: "70px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Expired Medicines</h5>
        </div>

        <div className="bg-white shadow p-3 mb-3" style={{ flex: "0 0 23%", height: "160px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/user.png" style={{ width: "65px", height: "70px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">System Users</h5>
        </div>
      </section> */}

      <section className="row gx-3 gy-3 p-3">
        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/money.jpg" alt="sales logo" style={{ width: "55px", height: "60px" }} />
            <h4>$0</h4>
          </div>
          <h5 className="mt-4">Total's Sales</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3 pt-0" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/windows.png" alt="category logo" style={{ width: "85px", height: "90px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Available Categories</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/folder.png" alt="medicine logo" style={{ width: "65px", height: "70px" }} />
            <h4>0</h4>
          </div>
          <h5 className="mt-2">Expired Medicines</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <img src="/images/user.png" alt="user logo" style={{ width: "65px", height: "70px" }} />
            <h4>0</h4>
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
          <img src="/images/pharmaregister.jpg" style={{width:"320px",height:"300px"}}></img>
        </div>
      </section>

    </div>
  );
}