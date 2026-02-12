import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

const AddEmployee = () => {
  const navigate = useNavigate();

  const initialState = {
    id: "",
    name: "",
    gender: "",
    email: "",
    mob: ""
  };

  const [employee, setEmployee] = useState(initialState);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const saveEmployee = (e) => {
    e.preventDefault();
    EmployeeService.add(employee)
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  // ✅ Clear Form Function
  const clearForm = () => {
    setEmployee(initialState);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>➕ Add Employee</h2>

        <form onSubmit={saveEmployee}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Employee ID</label>
            <input
              type="number"
              name="id"
              value={employee.id}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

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
            <button type="submit" style={styles.saveBtn}>
              Save
            </button>

            {/* ✅ Clear Button */}
            <button
              type="button"
              onClick={clearForm}
              style={styles.clearBtn}
            >
              Clear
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
    outline: "none"
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "25px"
  },
  saveBtn: {
    backgroundColor: "#2196F3",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },
  clearBtn: {
    backgroundColor: "#ff9800",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },
  cancelBtn: {
    backgroundColor: "#e53935",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default AddEmployee;
