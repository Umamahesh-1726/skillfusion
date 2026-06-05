package com.skillfusion.security;

import com.skillfusion.model.Admin;
import com.skillfusion.model.Student;
import com.skillfusion.repository.AdminRepository;
import com.skillfusion.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {
    @Autowired
    StudentRepository studentRepository;

    @Autowired
    AdminRepository adminRepository;

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // Try searching in Students table first
        java.util.Optional<Student> studentOpt = studentRepository.findByEmail(username);
        if (studentOpt.isPresent()) {
            Student student = studentOpt.get();
            if ("BLOCKED".equals(student.getStatus())) {
                throw new UsernameNotFoundException("User is blocked: " + username);
            }
            return new UserDetailsImpl(
                    student.getId(),
                    student.getName(),
                    student.getEmail(),
                    student.getPassword(),
                    Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + student.getRole().name()))
            );
        }

        // Try searching in Admins table
        Admin admin = adminRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User/Admin not found with username/email: " + username));

        return new UserDetailsImpl(
                admin.getId(),
                admin.getUsername(),
                admin.getUsername(),
                admin.getPassword(),
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_SUPER_ADMIN"))
        );
    }
}
