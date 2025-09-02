import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EnrollmentForm = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    name: "",
    fatherName: "",
    dob: "",
    gender: "male",
    maritalStatus: "single",
    contactNumber: "",
    address: "",
    email: ""
  });

  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("http://localhost:5000/api/enrollments", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Enrollment submitted");
      navigate("/Home");
    } catch (err) {
      setError(err.response?.data?.message || "Submit failed");
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ marginTop: 24 }}>
        <h2 style={{ marginTop: 0, marginBottom: 16 }}>Enrollment Form</h2>

        <form onSubmit={onSubmit} className="grid3">
          <div>
            <label>Full Name</label>
            <input className="input" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>

          <div>
            <label>Father, Guardian Name</label>
            <input className="input" value={form.fatherName}
              onChange={(e) => setForm({ ...form, fatherName: e.target.value })} />
          </div>

          <div>
            <label>Date of Birth</label>
            <input className="input" type="date" value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })} />
          </div>

          <div>
            <label>Gender</label>
            <select className="select" value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div>
            <label>Marital Status</label>
            <select className="select" value={form.maritalStatus}
              onChange={(e) => setForm({ ...form, maritalStatus: e.target.value })}>
              <option value="single">Single</option>
              <option value="married">Married</option>
            </select>
          </div>

          <div>
            <label>Contact Number</label>
            <input className="input" value={form.contactNumber}
              onChange={(e) => setForm({ ...form, contactNumber: e.target.value })} />
          </div>

          <div className="col">
            <label>Address</label>
            <input className="input" value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          <div className="col">
            <label>Email</label>
            <input className="input" type="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>

          {error && <div className="error">{error}</div>}

          <div className="col" style={{ marginTop: 8 }}>
            <button className="btn ok" type="submit">Submit Enrollment</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnrollmentForm;
