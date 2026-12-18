package com.wtn.marks.kafka;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class StudentEventConsumer {

    @KafkaListener(topics = "student-events", groupId = "marks-group")
    public void handleStudentRegistered(String eventPayload) {
        System.out.println("Received StudentRegisteredEvent in marks-service: " + eventPayload);
        // Initialize default marks record in studentdb.marks
    }
}
