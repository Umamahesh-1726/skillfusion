package com.skillfusion.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "inquiries")
@Data
public class Inquiry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;
    private String status = "PENDING";

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;
}
