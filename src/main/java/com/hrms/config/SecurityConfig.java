
package com.hrms.config;

import com.hrms.service.AppUserDetailsService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider(
            AppUserDetailsService userDetailsService,
            PasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder);
        return provider;
    }

    @Bean
    public AuthenticationSuccessHandler authenticationSuccessHandler() {

        return (request, response, authentication) -> {

            boolean isAdmin = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

            boolean isHRManager = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_HR_MANAGER"));

            boolean isPayrollManager = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_PAYROLL_MANAGER"));

            if (isAdmin) {
                response.sendRedirect("/admin-dashboard.html");

            } else if (isHRManager) {
                response.sendRedirect("/hr-manager-dashboard.html");

            } else if (isPayrollManager) {
                response.sendRedirect("/payroll-manager-dashboard.html");

            } else {
                response.sendRedirect("/employee-dashboard.html");
            }
        };
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            DaoAuthenticationProvider authenticationProvider,
            AuthenticationSuccessHandler successHandler) throws Exception {

        http
                .authenticationProvider(authenticationProvider)

                .csrf(csrf -> csrf.disable())

                .authorizeHttpRequests(auth -> auth

                        // Public pages and authentication APIs
                        .requestMatchers(
                                "/login.html",
                                "/register.html",
                                "/auth.css",
                                "/register.js",
                                "/forgot-password.html",
                                "/forgot-password.css",
                                "/forgot-password.js",
                                "/",
                                "/api/auth/register",
                                "/api/auth/forgot-password"
                        ).permitAll()

                        // Admin and HR Manager APIs
                        .requestMatchers(
                                "/api/employees/**",
                                "/api/attendance/**",
                                "/api/leaves/**"
                        ).hasAnyRole("ADMIN", "HR_MANAGER")

                        // Admin and Payroll Manager APIs
                        .requestMatchers(
                                "/api/payroll/**"
                        ).hasAnyRole("ADMIN", "PAYROLL_MANAGER")

                        // Admin dashboard
                        .requestMatchers(
                                "/admin-dashboard.html",
                                "/admin-dashboard.css",
                                "/admin-dashboard.js",
                                "/api/admin/activity-logs/**"
                        ).hasRole("ADMIN")

                        // HR Manager dashboard
                        .requestMatchers(
                                "/hr-manager-dashboard.html",
                                "/hr-manager-dashboard.css",
                                "/hr-manager-dashboard.js"
                        ).hasRole("HR_MANAGER")

                        // Payroll Manager dashboard
                        .requestMatchers(
                                "/payroll-manager-dashboard.html",
                                "/payroll-manager-dashboard.css",
                                "/payroll-manager-dashboard.js"
                        ).hasRole("PAYROLL_MANAGER")

                        // Employee dashboard and APIs
                        .requestMatchers(
                                "/employee-dashboard.html",
                                "/employee-dashboard.css",
                                "/employee-dashboard.js",
                                "/api/employee/**"
                        ).hasRole("EMPLOYEE")

                        // All other requests require authentication
                        .anyRequest().authenticated()
                )

                // Return 401 for unauthenticated API requests
                .exceptionHandling(exception -> exception
                        .defaultAuthenticationEntryPointFor(
                                new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED),
                                request -> request.getServletPath().startsWith("/api/")
                        )
                )

                // Form login
                .formLogin(form -> form
                        .loginPage("/login.html")
                        .loginProcessingUrl("/login")
                        .usernameParameter("username")
                        .passwordParameter("password")
                        .successHandler(successHandler)
                        .failureUrl("/login.html?error=true")
                        .permitAll()
                )

                // Logout
                .logout(logout -> logout
                        .logoutUrl("/logout")
                        .logoutSuccessUrl("/login.html?logout=true")
                        .permitAll()
                );

        return http.build();
    }
}
