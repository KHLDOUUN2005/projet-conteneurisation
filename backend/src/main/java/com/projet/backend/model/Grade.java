package com.projet.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "GRADES")
public class Grade {
	
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String courseName;

    private double gradeValue;

    @ManyToOne
    @JoinColumn(name = "student_id")
    @JsonIgnore
    private Student student;

    
    public Grade() {}

    public Grade(String courseName, double gradeValue, Student student) {
        this.courseName = courseName;
        this.gradeValue = gradeValue;
        this.student = student;
    }

    public Long getId() { return id; }
    public String getCourseName() { return courseName; }
    public double getGradeValue() { return gradeValue; }
    public Student getStudent() { return student; }
}