package com.skillfusion.controller;

import com.skillfusion.dto.JwtResponse;
import com.skillfusion.dto.LoginRequest;
import com.skillfusion.exception.ResourceNotFoundException;
import com.skillfusion.model.Admin;
import com.skillfusion.model.Institute;
import com.skillfusion.model.Course;
import com.skillfusion.model.Student;
import com.skillfusion.model.InstituteImage;
import com.skillfusion.service.FileStorageService;
import com.skillfusion.service.InstituteService;
import com.skillfusion.service.StudentService;
import com.skillfusion.service.CourseService;
import com.skillfusion.security.JwtUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    com.skillfusion.repository.AdminRepository adminRepository;

    @Autowired
    com.skillfusion.repository.StudentRepository studentRepository;

    @Autowired
    com.skillfusion.repository.InstituteRepository instituteRepository;

    @Autowired
    com.skillfusion.repository.CourseRepository courseRepository;

    @Autowired
    com.skillfusion.repository.InstituteImageRepository instituteImageRepository;

    @Autowired
    FileStorageService fileStorageService;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    InstituteService instituteService;

    @Autowired
    CourseService courseService;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateAdmin(@Valid @RequestBody LoginRequest loginRequest) {
        // Find if user is admin
        com.skillfusion.model.Admin admin = adminRepository.findByUsername(loginRequest.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found with username: " + loginRequest.getEmail()));

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        return ResponseEntity.ok(new JwtResponse(
                jwt, 
                "dummy-refresh-token", 
                admin.getId(), 
                admin.getUsername(), 
                List.of("ROLE_SUPER_ADMIN")
        ));
    }

    // Change Password API
    @PutMapping("/change-password")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> changePassword(@RequestParam String username, @RequestParam String newPassword) {
        Admin admin = adminRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));
        admin.setPassword(passwordEncoder.encode(newPassword));
        adminRepository.save(admin);
        return ResponseEntity.ok("Password changed successfully");
    }

    // Institute CRUD
    @PostMapping("/institutes")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> createInstitute(@RequestBody Institute institute) {
        return ResponseEntity.ok(instituteService.createInstitute(institute));
    }

    @GetMapping("/institutes")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('STUDENT')")
    public ResponseEntity<?> getAllInstitutes() {
        return ResponseEntity.ok(instituteService.getAllInstitutes());
    }

    @GetMapping("/institutes/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('STUDENT')")
    public ResponseEntity<?> getInstituteById(@PathVariable Long id) {
        return ResponseEntity.ok(instituteService.getInstituteById(id));
    }

    @PutMapping("/institutes/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> updateInstitute(@PathVariable Long id, @RequestBody Institute institute) {
        return ResponseEntity.ok(instituteService.updateInstitute(id, institute));
    }

    @DeleteMapping("/institutes/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> deleteInstitute(@PathVariable Long id) {
        instituteService.deleteInstitute(id);
        return ResponseEntity.ok("Institute deleted successfully");
    }

    // Course CRUD
    @PostMapping("/courses")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> createCourse(@RequestParam Long instituteId, @RequestBody Course course) {
        return ResponseEntity.ok(courseService.addCourse(instituteId, course));
    }

    @GetMapping("/courses")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('STUDENT')")
    public ResponseEntity<?> getAllCourses() {
        return ResponseEntity.ok(courseService.getAllCourses());
    }

    @PutMapping("/courses/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return ResponseEntity.ok(courseService.updateCourse(id, course));
    }

    @DeleteMapping("/courses/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.ok("Course deleted successfully");
    }

    // Student CRUD
    @GetMapping("/students")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @DeleteMapping("/students/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Student not found");
        }
        studentRepository.deleteById(id);
        return ResponseEntity.ok("Student deleted successfully");
    }

    @PatchMapping("/students/{id}/block")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> toggleBlockStudent(@PathVariable Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        
        if ("BLOCKED".equalsIgnoreCase(student.getStatus())) {
            student.setStatus("ACTIVE");
        } else {
            student.setStatus("BLOCKED");
        }
        studentRepository.save(student);
        return ResponseEntity.ok(student);
    }

    // Image Uploads
    @PostMapping("/institutes/{id}/logo")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> uploadLogo(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        Institute institute = instituteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Institute not found"));
        String logoUrl = fileStorageService.storeFile(file);
        institute.setLogoUrl(logoUrl);
        instituteRepository.save(institute);
        return ResponseEntity.ok(Map.of("logoUrl", logoUrl));
    }

    @PostMapping("/institutes/{id}/cover")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> uploadCover(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        Institute institute = instituteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Institute not found"));
        String coverUrl = fileStorageService.storeFile(file);
        institute.setCoverImageUrl(coverUrl);
        instituteRepository.save(institute);
        return ResponseEntity.ok(Map.of("coverImageUrl", coverUrl));
    }

    @PostMapping("/institutes/{id}/gallery")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> uploadGallery(@PathVariable Long id, @RequestParam("files") MultipartFile[] files) {
        Institute institute = instituteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Institute not found"));
        
        List<String> uploadedUrls = new ArrayList<>();
        for (MultipartFile file : files) {
            String imageUrl = fileStorageService.storeFile(file);
            InstituteImage img = InstituteImage.builder()
                    .institute(institute)
                    .imageUrl(imageUrl)
                    .build();
            instituteImageRepository.save(img);
            uploadedUrls.add(imageUrl);
        }
        return ResponseEntity.ok(uploadedUrls);
    }
}
