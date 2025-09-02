import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/enroll");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: "40px auto" }}>
        <h2 style={{ marginTop: 0, marginBottom: 16 }}>Welcome back</h2>
        <form onSubmit={onSubmit} className="row">
          <div className="col">
            <label>Email</label>
            <input className="input" type="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="col">
            <label>Password</label>
            <input className="input" type="password" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {error && <div className="error">{error}</div>}
          <div className="col" style={{ marginTop: 8 }}>
            <button className="btn primary" type="submit">Login</button>
          </div>
          <div className="muted">No account, <Link to="/register">register</Link>.</div>
        </form>
      </div>
    </div>
  );
};

export default Login;
