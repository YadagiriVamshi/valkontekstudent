package com.student.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.data.mongodb.core.MongoTemplate;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Bean
    CommandLineRunner checkDatabase(MongoTemplate mongoTemplate) {

        return args -> {
            System.out.println("============================");
            System.out.println("Connected Database: "
                    + mongoTemplate.getDb().getName());

            System.out.println("Collections: "
                    + mongoTemplate.getCollectionNames());

            System.out.println("Student Count: "
                    + mongoTemplate.getCollection("students")
                                   .countDocuments());

            System.out.println("============================");
        };
    }
}