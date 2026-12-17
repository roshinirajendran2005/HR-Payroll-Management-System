
            package com.hrms.service;
            import com.hrms.dto.ForgotPasswordRequest;
            import com.hrms.dto.ChangePasswordRequest;
            import com.hrms.entity.AppUser;
            import com.hrms.repository.AppUserRepository;
            import org.springframework.security.crypto.password.PasswordEncoder;
            import org.springframework.stereotype.Service;

            @Service
            public class AppUserService {

                private final AppUserRepository appUserRepository;
                private final PasswordEncoder passwordEncoder;

                public AppUserService(
                        AppUserRepository appUserRepository,
                        PasswordEncoder passwordEncoder) {
                    this.appUserRepository = appUserRepository;
                    this.passwordEncoder = passwordEncoder;
                }

                public AppUser registerEmployee(AppUser user) {

                    if (appUserRepository.existsByEmail(user.getEmail())) {
                        throw new RuntimeException("Email is already registered");
                    }

                    user.setRole("EMPLOYEE");
                    user.setPassword(passwordEncoder.encode(user.getPassword()));

                    return appUserRepository.save(user);
                }

                public AppUser findByEmail(String email) {
                    return appUserRepository.findByEmail(email)
                            .orElseThrow(() ->
                                    new RuntimeException("User not found"));
                }
                public AppUser updateProfile(String currentEmail,
                                             String fullName,
                                             String newEmail) {

                    AppUser user = findByEmail(currentEmail);

                    if (appUserRepository.existsByEmailAndIdNot(
                            newEmail, user.getId())) {
                        throw new RuntimeException("Email is already in use");
                    }

                    user.setFullName(fullName);
                    user.setEmail(newEmail);

                    return appUserRepository.save(user);
                }

                public void changePassword(
                        String email,
                        ChangePasswordRequest request) {

                    AppUser user = appUserRepository.findByEmail(email)
                            .orElseThrow(() -> new RuntimeException("User not found"));

                    if (request.getCurrentPassword() == null ||
                            !passwordEncoder.matches(
                                    request.getCurrentPassword(), user.getPassword())) {
                        throw new RuntimeException("Current password is incorrect");
                    }

                    if (request.getNewPassword() == null ||
                            request.getNewPassword().length() < 8) {
                        throw new RuntimeException(
                                "New password must contain at least 8 characters");
                    }

                    if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                        throw new RuntimeException("New password and confirmation do not match");
                    }

                    if (passwordEncoder.matches(
                            request.getNewPassword(), user.getPassword())) {
                        throw new RuntimeException(
                                "New password must be different from current password");
                    }

                    user.setPassword(passwordEncoder.encode(request.getNewPassword()));

                    appUserRepository.save(user);
                }

                public void forgotPassword(ForgotPasswordRequest request) {

                    if (request.getEmail() == null ||
                            request.getEmail().trim().isEmpty()) {
                        throw new RuntimeException("Email is required");
                    }

                    AppUser user = appUserRepository.findByEmail(
                                    request.getEmail().trim())
                            .orElseThrow(() ->
                                    new RuntimeException("Email is not registered"));

                    if (request.getNewPassword() == null ||
                            request.getNewPassword().length() < 8) {
                        throw new RuntimeException(
                                "Password must contain at least 8 characters");
                    }

                    if (!request.getNewPassword().equals(
                            request.getConfirmPassword())) {
                        throw new RuntimeException(
                                "New password and confirmation do not match");
                    }

                    user.setPassword(
                            passwordEncoder.encode(request.getNewPassword()));

                    appUserRepository.save(user);
                }

            }
