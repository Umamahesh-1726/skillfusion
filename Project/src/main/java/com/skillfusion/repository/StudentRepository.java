package com.skillfusion.repository;

import com.skillfusion.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long>, JpaSpecificationExecutor<Student> {
    Optional<Student> findByEmail(String email);
    Optional<Student> findByVerificationToken(String token);
    Boolean existsByEmail(String email);
}
