package com.skillfusion.service;

import com.skillfusion.dto.InstituteSignupRequest;
import com.skillfusion.dto.JwtResponse;
import com.skillfusion.dto.LoginRequest;
import com.skillfusion.dto.SignupRequest;
import com.skillfusion.dto.StudentSignupRequest;
import com.skillfusion.model.Role;
import com.skillfusion.model.Student;
import com.skillfusion.model.Institute;
import com.skillfusion.model.RefreshToken;
import com.skillfusion.repository.StudentRepository;
import com.skillfusion.repository.InstituteRepository;
import com.skillfusion.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class AuthService {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    StudentRepository studentRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    RefreshTokenService refreshTokenService;

    @Autowired
    EmailService emailService;

    @Autowired
    InstituteRepository instituteRepository;

    public JwtResponse authenticateUser(LoginRequest loginRequest) {
        Student student = studentRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Error: Student not found!"));

        if (!student.isVerified()) {
            throw new RuntimeException("Error: Please verify your email before logging in.");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        List<String> roles = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .collect(Collectors.toList());

        RefreshToken refreshToken = refreshTokenService.createRefreshToken(student.getId());

        return new JwtResponse(jwt, refreshToken.getToken(), student.getId(), userDetails.getUsername(), roles);
    }

    public String generateTokenFromUsername(String username) {
        return jwtUtils.generateTokenFromUsername(username);
    }

    public String registerUser(SignupRequest signUpRequest) {
        if (studentRepository.existsByEmail(signUpRequest.getEmail())) {
            throw new RuntimeException("Error: Email is already in use!");
        }

        String verificationToken = UUID.randomUUID().toString();

        Role userRole = Role.STUDENT;
        if (signUpRequest.getRole() != null) {
            try {
                userRole = Role.valueOf(signUpRequest.getRole());
            } catch (IllegalArgumentException e) {
                // Keep default
            }
        }

        Student student = Student.builder()
                .name(signUpRequest.getName())
                .email(signUpRequest.getEmail())
                .password(passwordEncoder.encode(signUpRequest.getPassword()))
                .status("ACTIVE")
                .verified(false)
                .verificationToken(verificationToken)
                .role(userRole)
                .build();

        studentRepository.save(student);

        sendVerificationEmail(student.getEmail(), student.getName(), verificationToken);

        return "Registration successful! Please check your email to verify your account.";
    }

    public String registerStudent(StudentSignupRequest req) {
        if (studentRepository.existsByEmail(req.getEmail())) {
            throw new RuntimeException("Error: Email is already in use!");
        }

        String verificationToken = UUID.randomUUID().toString();

        Student student = Student.builder()
                .name(req.getName())
                .email(req.getEmail())
                .mobileNumber(req.getMobileNumber())
                .password(passwordEncoder.encode(req.getPassword()))
                .status("ACTIVE")
                .verified(false)
                .verificationToken(verificationToken)
                .build();

        studentRepository.save(student);

        sendVerificationEmail(student.getEmail(), student.getName(), verificationToken);

        return "Registration successful! Please check your email to verify your account.";
    }

    public String registerInstitute(InstituteSignupRequest req) {
        if (studentRepository.existsByEmail(req.getEmail())) {
            throw new RuntimeException("Error: Email is already in use!");
        }

        Student student = Student.builder()
                .name(req.getOwnerName())
                .email(req.getEmail())
                .mobileNumber(req.getMobileNumber())
                .password(passwordEncoder.encode(req.getPassword()))
                .status("ACTIVE")
                .verified(true)
                .build();

        studentRepository.save(student);

        Institute institute = Institute.builder()
                .name(req.getInstituteName())
                .email(req.getEmail())
                .phone(req.getMobileNumber())
                .address(req.getAddress())
                .city(req.getCity())
                .state(req.getState())
                .website(req.getWebsite())
                .adminId(student.getId())
                .active(true)
                .build();

        instituteRepository.save(institute);

        return "Institute registered successfully! You can now log in.";
    }

    private void sendVerificationEmail(String email, String name, String token) {
        try {
            String verifyLink = "http://localhost:8080/api/auth/verify?token=" + token;
            emailService.sendEmail(
                email,
                "Verify Your Email - SkillFusion",
                "Hello " + name + ",\n\nPlease click the link below to verify your account:\n" + verifyLink
            );
        } catch (Exception e) {
            System.err.println("Failed to send verification email: " + e.getMessage());
        }
    }

    public String verifyUser(String token) {
        Student student = studentRepository.findByVerificationToken(token)
                .orElseThrow(() -> new RuntimeException("Error: Invalid verification token"));

        student.setVerified(true);
        student.setVerificationToken(null);
        studentRepository.save(student);

        return "Email verified successfully! You can now login.";
    }
}
