package com.example.Employee.Management.System.Repository;

import com.example.Employee.Management.System.Model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee ,Integer> {

    List<Employee> findByAgeBetween(int minAge ,int maxAge);
}
