package com.projet.backend.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.projet.backend.dto.GradeRequest;
import com.projet.backend.model.Grade;
import com.projet.backend.service.GradeService;

@RestController
@RequestMapping("/students")
public class GradeController {

    @Autowired
    private GradeService gradeService;

    @GetMapping("/{studentId}/grades")
    public List<Grade> getGradesByStudentId(@PathVariable Long studentId) {
        return gradeService.getGradeByStudentId(studentId);
    }
    
    @DeleteMapping("/grades/{gradeId}")
    public void deleteGrade(@PathVariable Long gradeId) {
        gradeService.deleteGrade(gradeId);
    }

    @PostMapping("/{studentId}/grades")
    public Grade addGrade(@PathVariable Long studentId, @RequestBody GradeRequest gradeRequest) {
        return gradeService.addGrade(gradeRequest.getCourseName(),
                gradeRequest.getGradeValue(), studentId);
    }
}