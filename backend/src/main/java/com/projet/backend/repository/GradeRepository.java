package com.projet.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.projet.backend.model.Grade;

public interface GradeRepository extends JpaRepository<Grade, Long>{
	List<Grade> findByStudentId(Long studentId);
}
