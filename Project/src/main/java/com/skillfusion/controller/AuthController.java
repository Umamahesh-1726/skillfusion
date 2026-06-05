package com.skillfusion.controller;

import com.skillfusion.dto.LoginRequest;
import com.skillfusion.dto.SignupRequest;
import com.skillfusion.dto.StudentSignupRequest;
import com.skillfusion.dto.JwtResponse;
import com.skillfusion.dto.TokenRefreshResponse;
import com.skillfusion.model.RefreshToken;
import com.skillfusion.model.Student;
import com.skillfusion.service.AuthService;
import com.skillfusion.service.EmailService;
import com.skillfusion.service.RefreshTokenService;
import com.skillfusion.repository.StudentRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthService authService;

    @Autowired
    EmailService emailService;

    @Autowired
    RefreshTokenService refreshTokenService;

    @Autowired
    StudentRepository studentRepository;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        return ResponseEntity.ok(authService.authenticateUser(loginRequest));
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        return ResponseEntity.ok(authService.registerUser(signUpRequest));
    }

    @PostMapping("/signup/student")
    public ResponseEntity<?> registerStudent(@Valid @RequestBody StudentSignupRequest studentSignupRequest) {
        return ResponseEntity.ok(authService.registerStudent(studentSignupRequest));
    }

    @PostMapping("/signup/institute")
    public ResponseEntity<?> registerInstitute(@Valid @RequestBody com.skillfusion.dto.InstituteSignupRequest instituteSignupRequest) {
        return ResponseEntity.ok(authService.registerInstitute(instituteSignupRequest));
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verifyUser(@RequestParam String token) {
        return ResponseEntity.ok(authService.verifyUser(token));
    }

    @PostMapping("/refreshtoken")
    public ResponseEntity<?> refreshToken(@Valid @RequestBody Map<String, String> request) {
        String requestRefreshToken = request.get("refreshToken");

        return refreshTokenService.findByToken(requestRefreshToken)
                .map(refreshTokenService::verifyExpiration)
                .map(RefreshToken::getStudent)
                .map(student -> {
                    String token = authService.generateTokenFromUsername(student.getEmail());
                    return ResponseEntity.ok(new TokenRefreshResponse(token, requestRefreshToken));
                })
                .orElseThrow(() -> new RuntimeException("Refresh token is not in database!"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestParam String email) {
        emailService.sendForgotPasswordEmail(email);
        return ResponseEntity.ok("Reset email sent successfully");
    }
}
