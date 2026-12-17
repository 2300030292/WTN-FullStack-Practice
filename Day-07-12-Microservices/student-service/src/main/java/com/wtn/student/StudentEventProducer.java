package com.wtn.student;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {
    private final KafkaTemplate<String, String> kafkaTemplate;

    public StudentEventProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishStudentRegistered(String payload) {
        kafkaTemplate.send("student-events", payload);
    }
}
