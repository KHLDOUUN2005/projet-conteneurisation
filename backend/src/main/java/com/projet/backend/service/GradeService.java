package com.projet.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.projet.backend.model.Grade;
import com.projet.backend.model.Student;
import com.projet.backend.repository.GradeRepository;
import com.projet.backend.repository.StudentRepository;

@Service
public class GradeService {
	@Autowired
	private StudentRepository studentRepository;
	@Autowired
	private GradeRepository gradeRepository;
	
	public List<Grade> getGradeByStudentId(Long studentId){
		return gradeRepository.findByStudentId(studentId);
	}
	
	public void deleteGrade(Long id) {
		gradeRepository.deleteById(id);
	}
	
	public Grade addGrade(String courseName, Double gradeValue, Long studentId) {
		Student student = studentRepository.findById(studentId).orElseThrow(() ->
		new RuntimeException("There is no Student wih this id : "+studentId));
		return gradeRepository.save(new Grade(courseName, gradeValue, student));
	}
}
