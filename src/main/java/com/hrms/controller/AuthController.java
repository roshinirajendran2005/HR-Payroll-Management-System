
package com.hrms.controller;

import com.hrms.entity.AppUser;
import com.hrms.service.AppUserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AppUserService appUserService;

    public AuthController(AppUserService appUserService) {
        this.appUserService = appUserService;
    }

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
}
