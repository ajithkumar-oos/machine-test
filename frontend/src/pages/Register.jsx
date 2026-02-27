import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const nav = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      login(res.data.token, res.data.user);

      if (res.data.user.role === "admin") nav("/admin");
      else nav("/biodata-form");
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 520 }}>
      <h3>Register</h3>

      <form className="card p-3" onSubmit={submit}>
        <input className="form-control mb-2" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input className="form-control mb-2" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input className="form-control mb-2" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <input className="form-control mb-3" type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} />

        <button className="btn btn-primary w-100">Register</button>

        <p className="mt-2 mb-0">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>

      <div className="alert alert-info mt-3">
        Note: First registered user becomes <b>Admin</b> (for testing).
      </div>
    </div>
  );
}