package com.wtn.marks;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    @GetMapping("/health")
    public String health() {
        return "Marks Service is up";
    }
}
