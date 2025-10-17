import { useNavigate } from "react-router-dom";

export default function Users(){
    const Navigate = useNavigate();
    return (
        <div style={{padding:20}}>
            <nav className="navbar">
                <h3>Users</h3>
                <button className="btn btn-success text-white p-2 px-3 fw-medium" 
                onClick={()=>Navigate('/admin/dashboard/adduser')}>+ Add User</button>
            </nav>
            <p>Dashboard / Users</p>

            <div className="overflow-x-auto w-full">
                <table className="table table-success table-striped">
                    <thead>
                        <tr>
                            <td>Name</td>
                            <td>Email</td>
                            <td>Role</td>
                            <td>Avatar</td>
                            <td>Created date</td>
                            <td>Actions</td>
                        </tr>
                    </thead>
                </table>
            </div>
        </div>
    )
}