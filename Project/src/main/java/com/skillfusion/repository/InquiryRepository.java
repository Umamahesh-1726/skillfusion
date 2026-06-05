package com.skillfusion.repository;

import com.skillfusion.model.Inquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    List<Inquiry> findByStudentId(Long studentId);
    List<Inquiry> findByCourseInstituteId(Long instituteId);
}
