package com.skillfusion.controller;

import com.skillfusion.model.Course;
import com.skillfusion.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    @Autowired
    CourseService courseService;

    @PostMapping("/institute/{instituteId}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> addCourse(@PathVariable Long instituteId, @RequestBody Course course) {
        return ResponseEntity.ok(courseService.addCourse(instituteId, course));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return ResponseEntity.ok(courseService.updateCourse(id, course));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTITUTE_ADMIN') or hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.ok("Course deleted successfully");
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchCourses(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) String mode,
            @RequestParam(required = false) String city) {
        return ResponseEntity.ok(courseService.searchCoursesDetailed(query, category, maxPrice, mode, city));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCourse(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getCourseById(id));
    }

    @GetMapping
    public ResponseEntity<?> getAllCourses() {
        return ResponseEntity.ok(courseService.getAllCourses());
    }

    @GetMapping("/institute/{instituteId}")
    public ResponseEntity<?> getCoursesByInstitute(@PathVariable Long instituteId) {
        return ResponseEntity.ok(courseService.getCoursesByInstitute(instituteId));
    }
}
