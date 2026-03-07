import { useEffect, useState } from "react";
import API from "../api/axios";

export default function BiodataForm() {
  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState("");

  const SERVER = "http://localhost:5000";

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "Male",
    address: ""
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/biodata/my");
        if (res.data.biodata) {
          const b = res.data.biodata;

          setForm({
            fullName: b.fullName || "",
            email: b.email || "",
            phone: b.phone || "",
            dob: b.dob ? b.dob.slice(0, 10) : "",
            gender: b.gender || "Male",
            address: b.address || ""
          });

          if (b.profileImage) {
            setPreview(`${SERVER}/uploads/${b.profileImage}`);
          }
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    setProfileImage(file || null);
    setPreview(file ? URL.createObjectURL(file) : "");
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        fd.append(key, value);
      });

      if (profileImage) {
        fd.append("profileImage", profileImage);
      }

      const res = await API.post("/biodata", fd, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert(res.data.message || "Submitted!");
    } catch (err) {
      alert(err.response?.data?.message || "Submit failed");
    }
  };

  if (loading) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4" style={{ maxWidth: 650 }}>
      <h3>User Biodata Form</h3>

      <form className="card p-3" onSubmit={submit}>
        <input
          className="form-control mb-2"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
        />

        <select
          className="form-select mb-2"
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <textarea
          className="form-control mb-2"
          name="address"
          placeholder="Address"
          rows="3"
          value={form.address}
          onChange={handleChange}
        />

        <label className="form-label">Profile Image</label>
        <input
          className="form-control mb-2"
          type="file"
          accept="image/*"
          onChange={onFile}
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{
              width: 120,
              height: 120,
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: 12
            }}
          />
        )}

        <button className="btn btn-primary w-100">Submit / Update</button>
      </form>
    </div>
  );
}