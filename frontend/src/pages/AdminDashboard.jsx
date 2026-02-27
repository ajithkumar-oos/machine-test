import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const SERVER = "http://localhost:5000";

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/biodata/all");
        setList(res.data.biodata || []);
      } catch (err) {
        alert(err.response?.data?.message || "Failed to load admin data");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h3>Admin Dashboard</h3>

      <div className="table-responsive">
        <table className="table table-bordered table-striped mt-3">
          <thead>
            <tr>
              <th>Profile</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Address</th>
              <th>User</th>
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">No biodata found</td>
              </tr>
            ) : (
              list.map((b) => (
                <tr key={b._id}>
                  <td>
                    {b.profileImage ? (
                      <img
                        src={`${SERVER}/uploads/${b.profileImage}`}
                        alt="profile"
                        style={{ width: 60, height: 60, objectFit: "cover", borderRadius: "50%" }}
                      />
                    ) : "—"}
                  </td>
                  <td>{b.fullName}</td>
                  <td>{b.email}</td>
                  <td>{b.phone}</td>
                  <td>{new Date(b.dob).toLocaleDateString()}</td>
                  <td>{b.gender}</td>
                  <td style={{ maxWidth: 220 }}>{b.address}</td>
                  <td>
                    <div><b>{b.userId?.name || "N/A"}</b></div>
                    <div className="text-muted" style={{ fontSize: 13 }}>
                      {b.userId?.email} ({b.userId?.role})
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}