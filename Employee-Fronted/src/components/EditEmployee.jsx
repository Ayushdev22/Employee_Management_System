import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    gender: "",
    email: "",
    mob: ""
  });

  useEffect(() => {
    EmployeeService.getById(id)
      .then((res) => setEmployee(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const updateEmployee = (e) => {
    e.preventDefault();
    EmployeeService.update(id, employee)
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>✏️ Edit Employee</h2>

        <form onSubmit={updateEmployee}>

          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Gender</label>
            <select
              name="gender"
              value={employee.gender}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              name="email"
              value={employee.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Mobile Number</label>
            <input
              type="text"
              name="mob"
              value={employee.mob}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.updateBtn}>
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              style={styles.cancelBtn}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    background: "#ffffff",
    padding: "35px",
    borderRadius: "15px",
    width: "420px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)"
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333"
  },
  formGroup: {
    marginBottom: "18px",
    display: "flex",
    flexDirection: "column"
  },
  label: {
    marginBottom: "6px",
    fontWeight: "600",
    color: "#444"
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
    transition: "0.3s"
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "25px"
  },
  updateBtn: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },
  cancelBtn: {
    backgroundColor: "#e53935",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default EditEmployee;
