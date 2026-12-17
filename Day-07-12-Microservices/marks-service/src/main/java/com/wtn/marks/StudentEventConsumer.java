package com.wtn.marks;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class StudentEventConsumer {
    @KafkaListener(topics = "student-events", groupId = "marks-group")
    public void consume(String message) {
        System.out.println("Marks Service received event: " + message);
    }
}
