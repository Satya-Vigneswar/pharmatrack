import { useState, useEffect } from "react";
import { fetchWithAuth } from "../services/api";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [openAbout,setOpenAbout] = useState(false);
    // const API_BASE = `http://127.0.0.1:8000`;
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
   const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

    useEffect(() => {
        fetchProfile();
    }, [])

    // const fetchProfile = async () => {
    //     try {
    //         const token = localStorage.getItem("access"); // Using correct token key
    //         const res = await fetch(`${API_BASE}/RegisterAdmin/my-profile/`, {
    //             headers: {
    //                 Authorization: `Bearer ${token}`,
    //             },
    //         });

    //         if (res.ok) {
    //             const data = await res.json();
    //             console.log('Profile data received:', data);
    //             setProfile(data);
    //         } else {
    //             console.error('Failed to fetch profile:', res.status);
    //         }
    //     } catch (err) {
    //         console.error('Error fetching profile:', err);
    //     }
    // };

const fetchProfile = async () => {
  try {
    const res = await fetchWithAuth(`${API_BASE}/RegisterAdmin/my-profile/`);

    if (res && res.ok) {
      const data = await res.json();
      setProfile(data);
    } else {
      console.error("Failed to fetch profile");
    }
  } catch (err) {
    console.error("Error fetching profile:", err);
  }
};

    return (
        <div style={{ padding: 20 }}>
            <h4>Profile</h4>
            <p>Dashboard / Profile</p>
            <div className="card shadow-sm border-0 bg-light">
        <div className="card-body">
          <div className="row align-items-center text-center text-md-start">

            {/* Profile Picture */}
            <div className="col-12 col-md-5 mb-3 mb-md-0 text-center">
              {profile?.profile_picture ? (
                <img
                  src={`${API_BASE}${profile.profile_picture}`}
                  alt="Profile"
                  className="img-fluid border rounded-circle shadow-sm"
                  style={{ width: "180px", height: "180px", objectFit: "cover" }}
                />
              ) : (
                <p className="text-muted">No profile picture</p>
              )}
            </div>

            {/* User Info */}
            <div className="col-12 col-md-7">
              <h4 className="fw-bold mb-1">
                {profile?.username || <span className="text-muted">No Username</span>}
              </h4>
              <p className="text-secondary mb-3">
                {profile?.email || <span className="text-muted">No Email</span>}
              </p>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-4" />

          {/* Button */}
          <div className="text-center">
            <button
              onClick={() => setOpenAbout(!openAbout)}
              className="btn btn-success px-4 py-2 rounded-pill fw-semibold"
            >
              About
            </button>
          </div>
        </div>
      </div>
            {openAbout &&(
                    <div className="card mt-3 bg-light rounded-2 p-4">
                        <div>
                          <h3>Personal Details</h3>
                          <table className="table table-striped">
                            <tbody>
                               <tr>
                                 <td>Name</td>
                                 <td>{profile.username}</td>
                               </tr>
                               <tr>
                                 <td>Email ID</td>
                                 <td>{`${profile.email}`}</td>
                               </tr>
                               <tr>
                                 <td>User Role</td>
                                 <td>{`${profile.role}`}</td>
                               </tr>
                               <tr>
                                 <td>Is SuperUser</td>
                                 <td>{`${profile.is_superuser}`}</td>
                               </tr>
                               <tr>
                                 <td>Is Staff</td>
                                 <td>{`${profile.is_staff}`}</td>
                               </tr>
                            </tbody>
                          </table>
                        </div>
                    </div>
                )}

        </div>
    )
}