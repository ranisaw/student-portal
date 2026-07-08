import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("student"));

  const [student, setStudent] = useState({
    rollNo: "",
    registrationNo: "",
    branch: "",
    semester: "",
    section: "",
    gender: "",
    dob: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    if (user) {
      setStudent({
        rollNo: user.rollNo || "",
        registrationNo: user.registrationNo || "",
        branch: user.branch || "",
        semester: user.semester || "",
        section: user.section || "",
        gender: user.gender || "",
        dob: user.dob || "",
        phone: user.phone || "",
        address: user.address || ""
      });
    }
  }, []);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      ...student
    };

    localStorage.setItem("student", JSON.stringify(updatedUser));

    alert("Student Details Saved Successfully ✅");
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="dashboard">

      <div className="profile">

        <h1>Student Dashboard</h1>

        <form onSubmit={handleSave}>

          <div className="input-group">
            <label>Name</label>
            <input value={user.name} readOnly />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input value={user.email} readOnly />
          </div>

          <div className="input-group">
            <label>Roll Number</label>
            <input
              type="text"
              name="rollNo"
              value={student.rollNo}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Registration Number</label>
            <input
              type="text"
              name="registrationNo"
              value={student.registrationNo}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Branch</label>
            <input
              type="text"
              name="branch"
              value={student.branch}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Semester</label>
            <input
              type="text"
              name="semester"
              value={student.semester}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Section</label>
            <input
              type="text"
              name="section"
              value={student.section}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Gender</label>
            <select
              name="gender"
              value={student.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select>
          </div>

          <div className="input-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={student.dob}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={student.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Address</label>
            <textarea
              name="address"
              value={student.address}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="save-btn">
            Save Details
          </button>

          <button
            type="button"
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </form>

      </div>

    </div>
  );
}

export default Dashboard;