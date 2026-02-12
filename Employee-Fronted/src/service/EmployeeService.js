import axios from "axios";

const BASE_URL = "http://localhost:8080/v1/employee/api";

class EmployeeService {

  getAll() {
    return axios.get(`${BASE_URL}/findAll`);
  }

  getById(id) {
    return axios.get(`${BASE_URL}/find/${id}`);
  }

  add(employee) {
    return axios.post(`${BASE_URL}/save`, employee);
  }

  update(id, employee) {
    return axios.put(`${BASE_URL}/update/${id}`, employee);
  }

  delete(id) {
    return axios.delete(`${BASE_URL}/delete/${id}`);
  }
}

export default new EmployeeService();
