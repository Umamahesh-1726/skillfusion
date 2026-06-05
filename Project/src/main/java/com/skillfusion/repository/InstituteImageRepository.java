package com.skillfusion.repository;

import com.skillfusion.model.InstituteImage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InstituteImageRepository extends JpaRepository<InstituteImage, Long> {
    List<InstituteImage> findByInstituteId(Long instituteId);
}
