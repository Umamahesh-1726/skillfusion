package com.skillfusion.repository;

import com.skillfusion.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long>, JpaSpecificationExecutor<Course> {
    List<Course> findByCourseNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(String courseName, String category);
    List<Course> findByInstituteId(Long instituteId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.course.id = :courseId")
    Double getAverageRating(Long courseId);
}
