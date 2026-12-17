
package com.hrms.config;

import com.hrms.entity.AppUser;
import com.hrms.repository.AppUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminAccountInitializer {

    @Value("${hrms.admin.name}")
    private String adminName;

    @Value("${hrms.admin.email}")
    private String adminEmail;

    @Value("${hrms.admin.password}")
    private String adminPassword;

    @Bean
    public CommandLineRunner createAccounts(
            AppUserRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            createAccount(repository, passwordEncoder,
                    adminName, adminEmail, adminPassword, "ADMIN");

            createAccount(repository, passwordEncoder,
                    "HR Manager", "hrmanager@hrms.com",
                    "HRManager@123", "HR_MANAGER");

            createAccount(repository, passwordEncoder,
                    "Payroll Manager", "payrollmanager@hrms.com",
                    "Payroll@123", "PAYROLL_MANAGER");
        };
    }

    private void createAccount(
            AppUserRepository repository,
            PasswordEncoder passwordEncoder,
            String name, String email, String password, String role) {

        if (!repository.existsByEmail(email)) {
            AppUser user = new AppUser();
            user.setFullName(name);
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setRole(role);
            repository.save(user);

            System.out.println(role + " account created successfully!");
        }
    }
}
