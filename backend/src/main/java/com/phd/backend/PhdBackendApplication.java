package com.phd.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class PhdBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(PhdBackendApplication.class, args);
    }
}
