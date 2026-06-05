package com.skillfusion.repository;

import com.skillfusion.model.RefreshToken;
import com.skillfusion.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    Optional<RefreshToken> findByToken(String token);
    Optional<RefreshToken> findByStudentId(Long studentId);

    @Modifying
    int deleteByStudent(Student student);

    @Modifying
    @Transactional
    int deleteByStudentId(Long studentId);
}
