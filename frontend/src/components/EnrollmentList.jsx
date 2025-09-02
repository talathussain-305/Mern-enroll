import { useEffect, useState } from "react";
import axios from "axios";

const EnrollmentList = () => {
  const token = localStorage.getItem("token");
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(5);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    fatherName: "",
    dob: "",
    gender: "male",
    maritalStatus: "single",
    contactNumber: "",
    address: "",
    email: ""
  });

  const fetchData = async () => {
    const params = { page, limit, search, gender, maritalStatus };
    const res = await axios.get("http://localhost:5000/api/enrollments", {
      headers: { Authorization: `Bearer ${token}` },
      params
    });
    setRows(res.data.data);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => { fetchData(); }, [page, search, gender, maritalStatus]);

  const onDelete = async (id) => {
    if (!confirm("Delete this enrollment, continue")) return;
    await axios.delete(`http://localhost:5000/api/enrollments/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchData();
  };

  const onEdit = (row) => {
    setEditingId(row._id);
    setEditForm({
      name: row.name,
      fatherName: row.fatherName,
      dob: row.dob?.slice(0, 10) || "",
      gender: row.gender,
      maritalStatus: row.maritalStatus,
      contactNumber: row.contactNumber,
      address: row.address,
      email: row.email
    });
  };

  const onSave = async () => {
    await axios.put(`http://localhost:5000/api/enrollments/${editingId}`, editForm, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setEditingId(null);
    fetchData();
  };

  const onCancel = () => setEditingId(null);

  const onResetFilters = () => {
    setSearch("");
    setGender("");
    setMaritalStatus("");
    setPage(1);
  };

  return (
    <div className="card">
      <div className="toolbar">
        <div className="row" style={{ flex: 1 }}>
          <input className="search-bar" placeholder="Search by name, father, email, contact"
                 value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} />
        </div>
        <button className="btn ghost" onClick={onResetFilters}>Reset</button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Father, Guardian</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Marital</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Address</th>
              <th style={{ width: 160 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan="9" className="muted">No data found</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r._id}>
                <td>
                  {editingId === r._id
                    ? <input className="input" value={editForm.name}
                             onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                    : r.name}
                </td>
                <td>
                  {editingId === r._id
                    ? <input className="input" value={editForm.fatherName}
                             onChange={(e) => setEditForm({ ...editForm, fatherName: e.target.value })} />
                    : r.fatherName}
                </td>
                <td>
                  {editingId === r._id
                    ? <input className="input" type="date" value={editForm.dob}
                             onChange={(e) => setEditForm({ ...editForm, dob: e.target.value })} />
                    : (r.dob ? new Date(r.dob).toLocaleDateString() : "")}
                </td>
                <td>
                  {editingId === r._id
                    ? (
                      <select className="select" value={editForm.gender}
                              onChange={(e) => setEditForm({ ...editForm, gender: e.target.value })}>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="custom">Custom</option>
                      </select>
                    )
                    : <span className="badge">{r.gender}</span>}
                </td>
                <td>
                  {editingId === r._id
                    ? (
                      <select className="select" value={editForm.maritalStatus}
                              onChange={(e) => setEditForm({ ...editForm, maritalStatus: e.target.value })}>
                        <option value="single">Single</option>
                        <option value="married">Married</option>
                      </select>
                    )
                    : <span className="badge">{r.maritalStatus}</span>}
                </td>
                <td>
                  {editingId === r._id
                    ? <input className="input" value={editForm.contactNumber}
                             onChange={(e) => setEditForm({ ...editForm, contactNumber: e.target.value })} />
                    : r.contactNumber}
                </td>
                <td>
                  {editingId === r._id
                    ? <input className="input" type="email" value={editForm.email}
                             onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                    : r.email}
                </td>
                <td>
                  {editingId === r._id
                    ? <input className="input" value={editForm.address}
                             onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} />
                    : r.address}
                </td>
                <td>
                  {editingId === r._id ? (
                    <div className="row">
                      <button className="btn ok" onClick={onSave}>Save</button>
                      <button className="btn ghost" onClick={onCancel}>Cancel</button>
                    </div>
                  ) : (
                    <div className="row">
                      <button className="btn primary" onClick={() => onEdit(r)}>Edit</button>
                      <button className="btn warn" onClick={() => onDelete(r._id)}>Delete</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="toolbar" style={{ justifyContent: "center", marginTop: 12 }}>
        <button className="btn ghost" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
        <div className="badge" style={{ borderColor: "#475569" }}>
          Page {page} of {totalPages}
        </div>
        <button className="btn ghost" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
};

export default EnrollmentList;
