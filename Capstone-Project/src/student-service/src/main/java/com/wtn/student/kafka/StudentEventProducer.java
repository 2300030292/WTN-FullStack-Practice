package com.wtn.student.kafka;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {

    private static final String TOPIC = "student-events";
    private final KafkaTemplate<String, String> kafkaTemplate;

    public StudentEventProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishStudentRegistered(String studentEventJson) {
        kafkaTemplate.send(TOPIC, studentEventJson);
    }
}
