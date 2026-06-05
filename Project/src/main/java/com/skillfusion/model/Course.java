package com.skillfusion.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Entity
@Table(name = "courses")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_name", nullable = false)
    private String courseName;

    private String category;

    @Column(length = 2000)
    private String description;

    private String duration;
    
    private Double fees;

    private String mode; // Online, Offline, Hybrid

    @Column(length = 4000)
    private String syllabus;

    @Column(name = "placement_support")
    private String placementSupport;

    @Column(name = "certificate_available")
    @Builder.Default
    private boolean certificateAvailable = true;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "institute_id", nullable = false)
    private Institute institute;
}
