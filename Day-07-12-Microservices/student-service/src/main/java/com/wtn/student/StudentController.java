package com.wtn.student;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentEventProducer producer;

    public StudentController(StudentEventProducer producer) {
        this.producer = producer;
    }

    @GetMapping("/health")
    public String health() {
        return "Student Service is up";
    }

    @PostMapping("/register")
    public String register(@RequestBody String payload) {
        producer.publishStudentRegistered(payload);
        return "Published student event: " + payload;
    }
}
