package com.wtn.jpaadv.controller;

import com.wtn.jpaadv.entity.Course;
import com.wtn.jpaadv.entity.Department;
import com.wtn.jpaadv.entity.StudentAdv;
import com.wtn.jpaadv.repository.DepartmentRepository;
import com.wtn.jpaadv.repository.StudentAdvRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/adv")
public class StudentAdvController {

    private final StudentAdvRepository studentRepo;
    private final DepartmentRepository deptRepo;

    public StudentAdvController(StudentAdvRepository studentRepo,
            DepartmentRepository deptRepo) {
        this.studentRepo = studentRepo;
        this.deptRepo = deptRepo;
    }

    @PostMapping("/departments")
    public Department createDepartment(@RequestBody Department dept) {
        return deptRepo.save(dept);
    }

    @GetMapping("/departments")
    public List<Department> getDepartments() {
        return deptRepo.findAll();
    }

    @PostMapping("/students")
    public StudentAdv createStudent(@RequestBody StudentAdv student) {
        return studentRepo.save(student);
    }

    @PutMapping("/students/{studentId}/department/{deptId}")
    public StudentAdv assignDepartment(@PathVariable Long studentId, @PathVariable Long deptId) {
        StudentAdv student = studentRepo.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found: " + studentId));
        Department dept = deptRepo.findById(deptId)
                .orElseThrow(() -> new RuntimeException("Department not found: " + deptId));
        student.setDepartment(dept);
        return studentRepo.save(student);
    }

    // Pagination & Sorting: /api/adv/students?page=0&size=2&sortBy=marks&dir=desc
    @GetMapping("/students")
    public Page<StudentAdv> getStudentsPaged(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "studentId") String sortBy,
            @RequestParam(defaultValue = "asc") String dir) {
        Sort sort = dir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        return studentRepo.findAll(PageRequest.of(page, size, sort));
    }

    // Filter by department name with pagination:
    // /api/adv/students/by-dept?deptName=CSE&page=0&size=5
    @GetMapping("/students/by-dept")
    public Page<StudentAdv> getByDepartment(
            @RequestParam String deptName,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return studentRepo.findByDepartment_Name(deptName, PageRequest.of(page, size));
    }

    // Custom JPQL top scorers: /api/adv/students/top?minMarks=85
    @GetMapping("/students/top")
    public List<StudentAdv> getTopScorers(@RequestParam(defaultValue = "80.0") Double minMarks) {
        return studentRepo.findTopScorers(minMarks);
    }

    // Custom JPQL name search: /api/adv/students/search?kw=narendra
    @GetMapping("/students/search")
    public List<StudentAdv> searchStudents(@RequestParam String kw) {
        return studentRepo.searchByName(kw);
    }
}