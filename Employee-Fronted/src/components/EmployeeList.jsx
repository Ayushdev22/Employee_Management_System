import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    EmployeeService.getAll().then(res => {
      setEmployees(res.data);
    }).catch(err => {
      console.log("Backend not connected", err);
    });
  };

  const deleteEmployee = (id) => {
    EmployeeService.delete(id).then(() => loadEmployees());
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>
        👨‍💼 Employee Database Management System
      </h1>

      <h3>Total Employees: {employees.length}</h3>

      <button 
        onClick={() => navigate("/add")}
        style={{
          backgroundColor: "#63bf66",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "15px"
        }}
      >
        + Add Employee
      </button>

      <table 
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 0 10px #ccc"
        }}
      >
        <thead style={{ backgroundColor: "#612929" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id} style={{ textAlign: "center" }}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.gender}</td>
              <td>{emp.email}</td>
              <td>{emp.mob}</td>
              <td>
                <button
                  onClick={() => navigate(`/edit/${emp.id}`)}
                  style={{ marginRight: "5px", background: "blue", color: "white" }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteEmployee(emp.id)}
                  style={{ background: "Red", color: "white" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {employees.length === 0 && (
            <tr>
              <td colSpan="6" style={{ padding: "20px" }}>
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
