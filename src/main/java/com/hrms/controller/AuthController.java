
package com.hrms.controller;

import com.hrms.dto.ChangePasswordRequest;
import com.hrms.dto.ProfileUpdateRequest;
import org.springframework.web.bind.annotation.PutMapping;
import com.hrms.entity.AppUser;
import com.hrms.service.AppUserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AppUserService appUserService;

    public AuthController(AppUserService appUserService) {
        this.appUserService = appUserService;
    }

    // Employee Registration
    @PostMapping("/register")
    public ResponseEntity<?> registerEmployee(@RequestBody AppUser user) {
        try {
            AppUser savedUser = appUserService.registerEmployee(user);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Employee account registered successfully. User ID: "
                            + savedUser.getId());

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Get Logged-in User Profile
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Authentication authentication) {

        AppUser user = appUserService.findByEmail(authentication.getName());

        Map<String, Object> profile = new HashMap<>();

        profile.put("id", user.getId());
        profile.put("fullName", user.getFullName());
        profile.put("email", user.getEmail());
        profile.put("role", user.getRole());
        profile.put("createdAt", user.getCreatedAt());

        return ResponseEntity.ok(profile);
    }
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @RequestBody ProfileUpdateRequest request,
            Authentication authentication) {

        try {
            if (request.getFullName() == null ||
                    request.getFullName().trim().isEmpty() ||
                    request.getEmail() == null ||
                    request.getEmail().trim().isEmpty()) {

                return ResponseEntity.badRequest()
                        .body("Name and email are required");
            }

            AppUser updatedUser = appUserService.updateProfile(
                    authentication.getName(),
                    request.getFullName().trim(),
                    request.getEmail().trim()
            );

            Map<String, Object> profile = new HashMap<>();
            profile.put("fullName", updatedUser.getFullName());
            profile.put("email", updatedUser.getEmail());
            profile.put("role", updatedUser.getRole());

            return ResponseEntity.ok(profile);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @RequestBody ChangePasswordRequest request,
            Authentication authentication) {

        try {
            appUserService.changePassword(
                    authentication.getName(), request);

            return ResponseEntity.ok(
                    "Password changed successfully");

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

}
