package com.wtn.rest.controller;

import com.wtn.rest.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final Map<Long, Student> store = new HashMap<>();

    public StudentController() {
        store.put(1L, new Student(1L, "Aarav Rao", "CSE", "aarav@example.com", 91.5));
        store.put(2L, new Student(2L, "Diya Nair", "ECE", "diya@example.com", 86.0));
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return new ArrayList<>(store.values());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        Student s = store.get(id);
        return s != null ? ResponseEntity.ok(s) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        store.put(student.getStudentId(), student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        if (!store.containsKey(id)) {
            return ResponseEntity.notFound().build();
        }
        updated.setStudentId(id);
        store.put(id, updated);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        return store.remove(id) != null
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}
