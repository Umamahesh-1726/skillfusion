package com.skillfusion.controller;

import com.skillfusion.model.Institute;
import com.skillfusion.service.InstituteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/institutes")
public class InstituteController {

    @Autowired
    InstituteService instituteService;

    @Autowired
    com.skillfusion.repository.InstituteRepository instituteRepository;

    @GetMapping("/admin/{adminId}")
    public ResponseEntity<?> getInstituteByAdminId(@PathVariable Long adminId) {
        Institute institute = instituteRepository.findByAdminId(adminId)
                .orElseThrow(() -> new com.skillfusion.exception.ResourceNotFoundException("Institute not found for admin: " + adminId));
        return ResponseEntity.ok(institute);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('INSTITUTE_ADMIN')")
    public ResponseEntity<?> updateInstitute(@PathVariable Long id, @RequestBody Institute institute) {
        return ResponseEntity.ok(instituteService.updateInstitute(id, institute));
    }

    @GetMapping("/{id}/inquiries")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('INSTITUTE_ADMIN')")
    public ResponseEntity<?> getInquiries(@PathVariable Long id) {
        return ResponseEntity.ok(instituteService.getInquiries(id));
    }

    @GetMapping("/{id}/reviews")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('INSTITUTE_ADMIN')")
    public ResponseEntity<?> getReviews(@PathVariable Long id) {
        return ResponseEntity.ok(instituteService.getReviews(id));
    }

    @GetMapping
    public ResponseEntity<?> getAllInstitutes() {
        return ResponseEntity.ok(instituteService.getAllInstitutes());
    }
}
