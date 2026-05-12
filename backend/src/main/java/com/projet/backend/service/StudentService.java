package com.projet.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.projet.backend.model.Student;
import com.projet.backend.repository.GradeRepository;
import com.projet.backend.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private GradeRepository gradeRepository;

    public List<Student> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        students.forEach(student -> 
            student.setGrades(gradeRepository.findByStudentId(student.getId()))
        );
        return students;
    }
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }
    
    public void deleteStudent(Long id) {
    	studentRepository.deleteById(id);
    }

    public Student createStudent(String name, LocalDate dateOfBirth) {
        Student student = new Student(name, dateOfBirth);
        return studentRepository.save(student); 
    }
}