package com.skillfusion.service;

import com.skillfusion.exception.ResourceNotFoundException;
import com.skillfusion.model.Institute;
import com.skillfusion.model.Inquiry;
import com.skillfusion.model.Review;
import com.skillfusion.repository.InstituteRepository;
import com.skillfusion.repository.InquiryRepository;
import com.skillfusion.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InstituteService {
    @Autowired
    InstituteRepository instituteRepository;

    @Autowired
    InquiryRepository inquiryRepository;

    @Autowired
    ReviewRepository reviewRepository;

    public Institute createInstitute(Institute institute) {
        return instituteRepository.save(institute);
    }

    public Institute updateInstitute(Long id, Institute details) {
        Institute institute = instituteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Institute not found"));
        
        institute.setName(details.getName());
        institute.setDescription(details.getDescription());
        institute.setAddress(details.getAddress());
        institute.setCity(details.getCity());
        institute.setState(details.getState());
        institute.setLocation(details.getLocation());
        institute.setPhone(details.getPhone());
        institute.setEmail(details.getEmail());
        institute.setWebsite(details.getWebsite());
        if (details.getLogoUrl() != null) {
            institute.setLogoUrl(details.getLogoUrl());
        }
        if (details.getCoverImageUrl() != null) {
            institute.setCoverImageUrl(details.getCoverImageUrl());
        }
        institute.setActive(details.isActive());

        return instituteRepository.save(institute);
    }

    public void deleteInstitute(Long id) {
        if (!instituteRepository.existsById(id)) {
            throw new ResourceNotFoundException("Institute not found");
        }
        instituteRepository.deleteById(id);
    }

    public Institute getInstituteById(Long id) {
        return instituteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Institute not found"));
    }

    public List<Institute> getAllInstitutes() {
        return instituteRepository.findAll();
    }

    public List<Inquiry> getInquiries(Long instituteId) {
        return inquiryRepository.findByCourseInstituteId(instituteId);
    }

    public List<Review> getReviews(Long instituteId) {
        return reviewRepository.findByCourseInstituteId(instituteId);
    }
}
