import { useEffect, useState } from "react";
import API from "../api/axios";

export default function MyBiodata() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const SERVER = "http://localhost:5000";

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/biodata/my");
        setData(res.data.biodata || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="container mt-4">Loading...</div>;

  if (!data) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">
          No biodata found. Please submit your biodata.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 750 }}>
      <h3>My Biodata</h3>

      <div className="card p-3">
        {data.profileImage && (
          <img
            src={`${SERVER}/uploads/${data.profileImage}`}
            alt="profile"
            style={{ width: 120, height: 120, objectFit: "cover", borderRadius: "50%" }}
          />
        )}

        <hr />

        <p><b>Full Name:</b> {data.fullName}</p>
        <p><b>Email:</b> {data.email}</p>
        <p><b>Phone:</b> {data.phone}</p>
        <p><b>DOB:</b> {new Date(data.dob).toDateString()}</p>
        <p><b>Gender:</b> {data.gender}</p>
        <p><b>Address:</b> {data.address}</p>
      </div>
    </div>
  );
}