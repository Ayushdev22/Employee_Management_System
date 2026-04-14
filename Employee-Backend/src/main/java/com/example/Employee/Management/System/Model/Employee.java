package com.example.Employee.Management.System.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name ="employee")
public class Employee {
    @Id
    @Column(name="Id")
    private int id ;

    @Column(name="Employee_name" ,nullable=false)
    private  String name ;

    @Column(name="Gender" ,nullable=false)
    private  String gender;

    @Column(name="Email" ,nullable=false,unique = true)
    private String email;

    @Column(name="Mob_No" ,nullable=false)
    private String mob ;

    @Column(name="age-no" ,nullable = false)
    private int age;

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMob() {
        return mob;
    }

    public void setMob(String mob) {
        this.mob = mob;
    }
}
