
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
    public CommandLineRunner createAdmin(
            AppUserRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (!repository.existsByEmail(adminEmail)) {

                AppUser admin = new AppUser();

                admin.setFullName(adminName);
                admin.setEmail(adminEmail);
                admin.setPassword(
                        passwordEncoder.encode(adminPassword));
                admin.setRole("ADMIN");

                repository.save(admin);

                System.out.println("HR Admin account created successfully!");
            }
        };
    }
}
