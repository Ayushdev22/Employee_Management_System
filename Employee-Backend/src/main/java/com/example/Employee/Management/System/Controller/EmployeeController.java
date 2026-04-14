package com.example.Employee.Management.System.Controller;

import com.example.Employee.Management.System.Model.Employee;
import com.example.Employee.Management.System.Service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173/")
@RestController
@RequestMapping("/v1/employee/api")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService ;

   @PostMapping("/save")
   public String addEmployees(@RequestBody Employee employee){
     String response = employeeService.addEmployee(employee);
      return response ;
   }
   @GetMapping("/findAll")
    public List<Employee> findAllEmployees(){
      List<Employee> employeeList = employeeService.findAllEmployee();
      return employeeList;
   }
   @GetMapping("/find/{id}")
    public Employee findById(@PathVariable int id){
      Employee employee = employeeService.findById(id);
      return employee ;
   }

   @DeleteMapping("/delete/{id}")
    public String deleteById(@PathVariable int id){
       String response = employeeService.deleteemployee(id);
       return response;
   }

   @PutMapping("/update/{id}")
    public String updateEmployees(@PathVariable int id , @RequestBody Employee newEmployee){
       String response = employeeService.updateEmployee(id ,newEmployee);
       return response;
   }
   @GetMapping("/age")
    public List<Employee> findByAges(@RequestParam int minAge ,@RequestParam int maxAge){
       return employeeService.getEmployeeByRange(minAge ,maxAge);
   }


}
