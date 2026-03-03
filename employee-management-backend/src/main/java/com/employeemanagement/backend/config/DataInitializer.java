package com.employeemanagement.backend.config;

import com.employeemanagement.backend.model.Employee;
import com.employeemanagement.backend.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(EmployeeRepository repo) {
        return args -> {
            repo.save(Employee.builder()
                    .name("Alice Johnson")
                    .email("alice.johnson@company.com")
                    .department("Engineering")
                    .position("Senior Engineer")
                    .salary(95000.0)
                    .build());

            repo.save(Employee.builder()
                    .name("Bob Martinez")
                    .email("bob.martinez@company.com")
                    .department("Marketing")
                    .position("Marketing Manager")
                    .salary(75000.0)
                    .build());

            repo.save(Employee.builder()
                    .name("Carol White")
                    .email("carol.white@company.com")
                    .department("Human Resources")
                    .position("HR Specialist")
                    .salary(65000.0)
                    .build());

            repo.save(Employee.builder()
                    .name("David Lee")
                    .email("david.lee@company.com")
                    .department("Finance")
                    .position("Financial Analyst")
                    .salary(80000.0)
                    .build());

            repo.save(Employee.builder()
                    .name("Emma Davis")
                    .email("emma.davis@company.com")
                    .department("Engineering")
                    .position("Junior Developer")
                    .salary(60000.0)
                    .build());
        };
    }
}
