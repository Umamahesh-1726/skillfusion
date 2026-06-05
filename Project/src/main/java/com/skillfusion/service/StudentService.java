package com.skillfusion.service;

import com.skillfusion.exception.ResourceNotFoundException;
import com.skillfusion.model.*;
import com.skillfusion.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    @Autowired
    StudentRepository studentRepository;

    @Autowired
    CourseRepository courseRepository;

    @Autowired
    ReviewRepository reviewRepository;

    @Autowired
    InquiryRepository inquiryRepository;

    @Autowired
    WishlistRepository wishlistRepository;

    public Review submitReview(Long courseId, String studentEmail, Review review) {
        Student student = studentRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        
        review.setStudent(student);
        review.setCourse(course);
        return reviewRepository.save(review);
    }

    public Inquiry sendInquiry(Long courseId, String studentEmail, String message) {
        Student student = studentRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        
        Inquiry inquiry = new Inquiry();
        inquiry.setStudent(student);
        inquiry.setCourse(course);
        inquiry.setMessage(message);
        return inquiryRepository.save(inquiry);
    }

    public Wishlist addToWishlist(Long courseId, String studentEmail) {
        Student student = studentRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        
        Wishlist wishlist = new Wishlist();
        wishlist.setStudent(student);
        wishlist.setCourse(course);
        return wishlistRepository.save(wishlist);
    }

    public List<Wishlist> getWishlist(String email) {
        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        return wishlistRepository.findByStudentId(student.getId());
    }

    public List<Inquiry> getInquiries(String email) {
        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        return inquiryRepository.findByStudentId(student.getId());
    }
}
