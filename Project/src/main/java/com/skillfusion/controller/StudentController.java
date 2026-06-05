package com.skillfusion.controller;

import com.skillfusion.model.Review;
import com.skillfusion.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    @Autowired
    StudentService studentService;

    @PostMapping("/courses/{courseId}/review")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> submitReview(@PathVariable Long courseId, @RequestParam String email, @RequestBody Review review) {
        return ResponseEntity.ok(studentService.submitReview(courseId, email, review));
    }

    @PostMapping("/courses/{courseId}/inquiry")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> sendInquiry(@PathVariable Long courseId, @RequestParam String email, @RequestBody String message) {
        return ResponseEntity.ok(studentService.sendInquiry(courseId, email, message));
    }

    @PostMapping("/courses/{courseId}/wishlist")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> addToWishlist(@PathVariable Long courseId, @RequestParam String email) {
        return ResponseEntity.ok(studentService.addToWishlist(courseId, email));
    }

    @GetMapping("/wishlist")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> getWishlist(@RequestParam String email) {
        return ResponseEntity.ok(studentService.getWishlist(email));
    }

    @GetMapping("/inquiries")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> getInquiries(@RequestParam String email) {
        return ResponseEntity.ok(studentService.getInquiries(email));
    }
}
