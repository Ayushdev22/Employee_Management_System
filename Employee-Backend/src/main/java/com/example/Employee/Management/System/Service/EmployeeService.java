package com.example.Employee.Management.System.Service;

import com.example.Employee.Management.System.Model.Employee;
import com.example.Employee.Management.System.Repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository ;

    // Employee add
    public String addEmployee(Employee employee){
        employeeRepository.save(employee);
        return "Employee add Successfully";
    }
    // find all employee by age
    public List<Employee> getEmployeeByRange(int min_age , int max_age){
        return employeeRepository.findByAgeBetween(min_age ,max_age);
    }

    // find All employee
    public List<Employee> findAllEmployee(){
        List<Employee> employeeList = employeeRepository.findAll();
        return employeeList;
    }

    // find by id
    public Employee findById(int id){
        Optional<Employee> employeeOptional = employeeRepository.findById(id);
        if(employeeOptional.isPresent()){
           return employeeOptional.get();
        }else{
          return  null ;
        }
    }

    // delete employee

    public String deleteemployee(int id){
        employeeRepository.deleteById(id);
        return "delete employee";
    }

    // update employee

    public String updateEmployee(int id ,Employee newEmployee){
       Employee employeeExits = findById(id);

       if(employeeExits != null){
           employeeRepository.save(newEmployee);
           return "employee update successfully";
       }
       return "Employee is not found for update";
    }
}
