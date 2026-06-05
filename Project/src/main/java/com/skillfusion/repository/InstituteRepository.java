package com.skillfusion.repository;

import com.skillfusion.model.Institute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.List;
import java.util.Optional;

public interface InstituteRepository extends JpaRepository<Institute, Long>, JpaSpecificationExecutor<Institute> {
    List<Institute> findByActive(boolean active);
    Optional<Institute> findByAdminId(Long adminId);
}
