import { useState } from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AddUser() {
    const [form,setForm] = useState({username:"",email:"",password:"",confirm_password:""});
    // ,role:"" confirmPassword fullName
    const [role,setRole] = useState("");
    const [image,setImage] = useState(null);
    // default image served from public/images folder (place your default image there)
    const [defaultImage,setDefaultImage] = useState('');
    const navigate = useNavigate();
    // const API_BASE = 'http://127.0.0.1:8000';
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
  const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

   function handleChange(e) {
      setForm({ ...form,[e.target.id]: e.target.value });
   }
    
    const handleProfileImage = (e) => {
        setImage(e.target.files[0]);
    }
    
    // async function handleSubmit (e){
    //     e.preventDefault();
    //     const formData  = new FormData();
    //     if(image){
    //         formData.append("profilePic",image);
    //     }
    //     else{
    //         setDefaultImage('/images/default-user.png');
    //         formData.append('profilePic',defaultImage);
    //     }

    //     try{
    //       if(role === 'salesperson'){
    //         const res = await axios.post(`${API_BASE}/RegisterAdmin/register/salesperson/`,form);
    //         if(res.status){
    //         setForm({username:"",email:"",password:"",confirm_password:""});
    //         await fetch(`${API_BASE}/RegisterAdmin/register/upload-profile-pic/`,{
    //             method:"POST",
    //             body:formData,
    //         });
    //     }else{return;}
    //       }
    //       else{
    //         const res = await axios.post(`${API_BASE}/RegisterAdmin/register/admin/`, form);
    //         if(res.status){
    //         setForm({username:"",email:"",password:"",confirm_password:""});
    //         await fetch(`${API_BASE}/RegisterAdmin/register/upload-profile-pic/`,{
    //             method:"POST",
    //             body:formData,
    //         });
    //     }else{return;}
    //       }
    //         alert(`${role} added successfully`);
    //         navigate("/admin/dashboard/user");
          
    //     }catch(err){
    //         // console.log(err);
    //         console.log(err.response?.data, err.response?.status, err.message);
    //         alert("Error adding user");
    //     }
    // };

//     async function handleSubmit(e) {
//   e.preventDefault();

//   const formData = new FormData();

//   // ✅ Check and append image correctly
//   if (image) {
//     formData.append("profilePic", image);
//   } else {
//     setDefaultImage('/images/default-user.png');
//     // const defaultImg = '/images/default-user.png';
//     formData.append('profilePic', defaultImage);
//   }

//   try {
//     let res;

//     // ✅ Use the correct form variable (you had 'form' already)
//     if (role === 'salesperson') {
//       res = await axios.post(`${API_BASE}/RegisterAdmin/register/salesperson/`, form);
//     } else {
//       res = await axios.post(`${API_BASE}/RegisterAdmin/register/admin/`, form);
//     }

//     if (res.status === 200 || res.status === 201) {
//       setForm({
//         username: "",
//         email: "",
//         password: "",
//         confirm_password: ""
//       });

//       // ✅ Upload profile pic separately
//       await fetch(`${API_BASE}/RegisterAdmin/register/upload-profile-pic/`, {
//         method: "POST",
//         body: formData,
//       });
//       setDefaultImage(null);
//       alert(`${role} added successfully`);
//       navigate("/admin/dashboard/user");
//     }

//   } catch (err) {
//     console.error(
//       err.response?.data,
//       err.response?.status,
//       err.message
//     );
//     alert("Error adding user");
//   }
// }

// async function handleSubmit(e) {
//   e.preventDefault();

//   // 📝 Build formData for profile pic
//   const formData = new FormData();
//   if (image) {
//     formData.append("profilePic", image);}
// //   } else {
// //     setDefaultImage('/images/default-user.png');
// //     formData.append("profilePic", defaultImage);
// //   }

//   try {
//     // 🧠 Build the JSON body for registration
//     const registerBody = JSON.stringify({
//       username: form.username,
//       email: form.email,
//       password: form.password,
//       confirm_password: form.confirm_password,
//     });

//     // 🧭 Determine endpoint by role
//     const registerUrl =
//       role === "salesperson"
//         ? `${API_BASE}/RegisterAdmin/register/salesperson/`
//         : `${API_BASE}/RegisterAdmin/register/admin/`;

//     // 📡 First request — register the user
//     const registerRes = await fetch(registerUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: registerBody,
//     });

//     if (!registerRes.ok) {
//       const errorData = await registerRes.json();
//       console.error("Registration failed:", errorData);
//       alert("Failed to register user");
//       return;
//     }

//     // ✅ Clear form after successful registration
//     setForm({
//       username: "",
//       email: "",
//       password: "",
//       confirm_password: "",
//     });

//     // 📸 Second request — upload profile picture
//     const uploadRes = await fetch(
//       `${API_BASE}/RegisterAdmin/register/upload-profile-pic/`,
//       {
//         method: "POST",
//         body: formData,
//       }
//     );

//     if (!uploadRes.ok) {
//       const uploadError = await uploadRes.json();
//       console.error("Upload failed:", uploadError);
//       alert("User created but failed to upload profile picture");
//       return;
//     }
    
//     setDefaultImage(null)
//     alert(`${role} added successfully`);
//     navigate("/admin/dashboard/user");
//   } catch (err) {
//     console.error("Unexpected error:", err);
//     alert("Error adding user");
//   }
// }

async function handleSubmit(e) {
  e.preventDefault();

  // 📝 Build formData for profile pic
  const formData = new FormData();
  if (image) {
    formData.append("profilePic", image);
  }

  try {
    // 🧠 Build JSON body for registration
    const registerBody = JSON.stringify({
      username: form.username,
      email: form.email,
      password: form.password,
      confirm_password: form.confirm_password,
    });

    // 🧭 Determine endpoint by role
    const registerUrl =
      role === "salesperson"
        ? `${API_BASE}/RegisterAdmin/register/salesperson/`
        : `${API_BASE}/RegisterAdmin/register/admin/`;

    // 📡 First request — register the user
    const registerRes = await fetch(registerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: registerBody,
    });

    if (!registerRes.ok) {
      const errorData = await registerRes.json();
      console.error("Registration failed:", errorData);
      alert("Failed to register user");
      return;
    }

    const registerData = await registerRes.json();
    const userId = registerData.id; // 👈 make sure backend returns user ID

    console.log(" Register response:", registerData);
    console.log(" userId:", registerData.id);


    // ✅ Clear form after successful registration
    setForm({
      username: "",
      email: "",
      password: "",
      confirm_password: "",
    });

    // 📸 Second request — upload profile picture if there's an image
    if (image) {
      formData.append("userId", userId); // 👈 send user ID with the image

      const uploadRes = await fetch(`${API_BASE}/RegisterAdmin/register/upload-profile-pic/`, {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        const uploadError = await uploadRes.json();
        console.error("Upload failed:", uploadError);
        alert("User created but failed to upload profile picture");
        return;
      }
    }

    alert(`${role} added successfully`);
    navigate("/admin/dashboard/user");
  } catch (err) {
    console.error("Unexpected error:", err);
    alert("Error adding user");
  }
}

    return (

        <div style={{ padding: 20 }}>
            <h4 className="fw-medium">Add Users</h4>
            <p>Dashboard / Add User</p>

            <div className="bg-secondary p-4 rounded">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3"> 
                        <div className="col-12 col-md-12">
                            <label htmlFor="username" className="form-label text-white">Full Name</label>
                            <input type="text" id="username" value={form.username} onChange={handleChange} className="form-control" />
                        </div>
                        <div className="col-12 col-md-12">
                            <label htmlFor="email" className="form-label text-white">Email</label>
                            <input type="email" id="email" value={form.email} onChange={handleChange} className="form-control" />
                        </div>
                        <div className="col-12 col-md-12">
                            <label htmlFor="role" className="form-label text-white">Role</label>
                            {/* <input type="text" id="role" value={form.role} onChange={handleChange} className="form-control" /> */}
                            <select id="role" value={role} onChange={(e)=>setRole(e.target.value)} className="form-control">
                                <option value="">Select Role</option>
                                <option value="admin">Admin</option>
                                <option value="salesperson">Sales Person</option>
                            </select>
                        </div>
                        <div className="col-12 col-md-12">
                            <label htmlFor="image" className="form-label text-white">Picture</label>
                            <input type="file" id="image" onChange={handleProfileImage} className="form-control" />
                        </div>
                        <div className="col-12 col-md-6">
                            <label htmlFor="password" className="form-label text-white">Password</label>
                            <input type="password" id="password" value={form.password} onChange={handleChange} className="form-control" />
                        </div>
                        <div className="col-12 col-md-6">
                            <label htmlFor="confirm_password" className="form-label text-white">Confirm Password</label>
                            <input type="password" id="confirm_password" value={form.confirm_password} onChange={handleChange} className="form-control" />
                        </div>
                        <div className="text-center"><button type="submit" className="btn btn-success px-3 py-2 rounded">Submit</button></div>
                    </div>
                </form>
            </div>

        </div>
    )
}