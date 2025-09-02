import { useNavigate } from "react-router-dom";
import EnrollmentList from "../components/EnrollmentList.jsx";

const Home = () => {
  const navigate = useNavigate();
  const onAdd = () => navigate("/enroll");

  return (
    <div className="container">
      <div className="toolbar">
        <h2 style={{ margin: 0 }}>Your Enrollments</h2>
        <button className="btn ok" onClick={onAdd}>Add Enrollment</button>
      </div>
      <EnrollmentList />
    </div>
  );
};

export default Home;
