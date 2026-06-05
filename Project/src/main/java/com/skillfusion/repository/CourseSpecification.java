package com.skillfusion.repository;

import com.skillfusion.model.Course;
import org.springframework.data.jpa.domain.Specification;

public class CourseSpecification {
    public static Specification<Course> hasTitle(String title) {
        return (root, query, cb) -> title == null ? null : cb.like(cb.lower(root.get("courseName")), "%" + title.toLowerCase() + "%");
    }

    public static Specification<Course> hasCategory(String category) {
        return (root, query, cb) -> category == null ? null : cb.equal(root.get("category"), category);
    }

    public static Specification<Course> hasPriceLessThen(Double price) {
        return (root, query, cb) -> price == null ? null : cb.lessThanOrEqualTo(root.get("fees"), price);
    }

    public static Specification<Course> hasMode(String mode) {
        return (root, query, cb) -> mode == null ? null : cb.equal(root.get("mode"), mode);
    }

    public static Specification<Course> hasCity(String city) {
        return (root, query, cb) -> city == null ? null : cb.equal(root.get("institute").get("city"), city);
    }
}
