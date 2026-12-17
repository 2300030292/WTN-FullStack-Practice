package com.wipro.student;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = { "com.wipro.student", "wtn.ex" })
public class StudentExceptionApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentExceptionApplication.class, args);
    }
}