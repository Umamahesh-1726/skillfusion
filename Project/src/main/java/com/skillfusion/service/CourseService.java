package com.skillfusion.service;

import com.skillfusion.exception.ResourceNotFoundException;
import com.skillfusion.model.Course;
import com.skillfusion.model.Institute;
import com.skillfusion.repository.CourseRepository;
import com.skillfusion.repository.CourseSpecification;
import com.skillfusion.repository.InstituteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {
    @Autowired
    CourseRepository courseRepository;

    @Autowired
    InstituteRepository instituteRepository;

    public Course addCourse(Long instituteId, Course course) {
        Institute institute = instituteRepository.findById(instituteId)
                .orElseThrow(() -> new ResourceNotFoundException("Institute not found"));
        course.setInstitute(institute);
        return courseRepository.save(course);
    }

    public Course updateCourse(Long id, Course courseDetails) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        
        course.setCourseName(courseDetails.getCourseName());
        course.setDescription(courseDetails.getDescription());
        course.setCategory(courseDetails.getCategory());
        course.setFees(courseDetails.getFees());
        course.setDuration(courseDetails.getDuration());
        course.setMode(courseDetails.getMode());
        course.setSyllabus(courseDetails.getSyllabus());
        course.setPlacementSupport(courseDetails.getPlacementSupport());
        course.setCertificateAvailable(courseDetails.isCertificateAvailable());

        return courseRepository.save(course);
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }

    public List<Course> searchCoursesDetailed(String title, String category, Double maxPrice, String mode, String city) {
        Specification<Course> spec = Specification.where(CourseSpecification.hasTitle(title))
                .and(CourseSpecification.hasCategory(category))
                .and(CourseSpecification.hasPriceLessThen(maxPrice))
                .and(CourseSpecification.hasCity(city));
        
        if (mode != null) {
            spec = spec.and(CourseSpecification.hasMode(mode));
        }

        return courseRepository.findAll(spec);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
    }

    public List<Course> getCoursesByInstitute(Long instituteId) {
        return courseRepository.findByInstituteId(instituteId);
    }
}
