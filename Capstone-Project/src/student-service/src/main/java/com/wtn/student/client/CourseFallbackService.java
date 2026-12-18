package com.wtn.student.client;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class CourseFallbackService {

    @CircuitBreaker(name = "courseService", fallbackMethod = "courseFallback")
    public Map<String, Object> getCourseDetails(Long courseId) {
        // Call course-service via OpenFeign / RestTemplate here
        return Map.of("courseId", courseId, "courseName", "Spring Boot Microservices", "status", "LIVE");
    }

    public Map<String, Object> courseFallback(Long courseId, Throwable ex) {
        return Map.of(
            "courseId", courseId,
            "courseName", "Cached / Unavailable Course",
            "status", "FALLBACK",
            "message", "course-service is temporarily unavailable"
        );
    }
}
