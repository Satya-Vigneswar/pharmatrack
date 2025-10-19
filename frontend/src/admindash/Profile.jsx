import { useState, useEffect } from "react";
import { fetchWithAuth } from "../services/api";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [openAbout,setOpenAbout] = useState(false);
    const API_BASE = `http://127.0.0.1:8000`;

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
            <div className="bg-secondary rounded-2 p-4">
                <div className="row p-4 pt-1 g-3 mt-2 border-bottom border-dark">
                    {/* Profile Picture Column */}
                    <div className="col-12 col-md-6 text-center">
                        {profile?.profile_picture ? (
                            <img
                                src={`${API_BASE}${profile.profile_picture}`}
                                alt="Profile"
                                className="img-fluid rounded"
                                style={{ maxWidth: "200px" }}
                            />
                        ) : (
                            <p>No profile picture</p>
                        )}
                    </div>

                    {/* Username & Email Column */}
                    <div className="col-12 col-md-6">
                        <div className="mb-3">
                           {profile?.username ? (
                            <h3>{profile.username}</h3>
                            ) : (
                                <p>No Username</p>
                            )}
                        </div>
                        <div>
                           {profile?.email ? (
                            <h4>{profile.email}</h4>
                            ) : (
                                <p>No Email</p>
                            )}
                        </div>   
                    </div>

                </div>
                <div className="mt-3 text-center">
                    <button onClick={()=>setOpenAbout(!openAbout)} className="btn btn-success sw-semibold rounded px-3 py-2 me-3 ">About</button>
                </div>
                
            </div>
            {openAbout &&(
                    <div className="mt-3 bg-secondary rounded-2 p-4">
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