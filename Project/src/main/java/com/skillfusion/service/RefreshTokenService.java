package com.skillfusion.service;

import com.skillfusion.model.RefreshToken;
import com.skillfusion.repository.RefreshTokenRepository;
import com.skillfusion.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
public class RefreshTokenService {
    @Value("${skillfusion.jwt.refreshExpirationMs}")
    private Long refreshTokenDurationMs;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

    @Autowired
    private StudentRepository studentRepository;

    public Optional<RefreshToken> findByToken(String token) {
        return refreshTokenRepository.findByToken(token);
    }

    public RefreshToken createRefreshToken(Long studentId) {

        Optional<RefreshToken> existing =
                refreshTokenRepository.findByStudentId(studentId);

        if (existing.isPresent()) {

            RefreshToken token = existing.get();

            token.setToken(UUID.randomUUID().toString());

            token.setExpiryDate(
                    Instant.now().plusMillis(refreshTokenDurationMs));

            return refreshTokenRepository.save(token);
        }

        RefreshToken refreshToken = new RefreshToken();

        refreshToken.setStudent(
                studentRepository.findById(studentId)
                        .orElseThrow(() ->
                                new RuntimeException("Student not found")));

        refreshToken.setToken(UUID.randomUUID().toString());

        refreshToken.setExpiryDate(
                Instant.now().plusMillis(refreshTokenDurationMs));

        return refreshTokenRepository.save(refreshToken);
    }
    public RefreshToken verifyExpiration(RefreshToken token) {
        if (token.getExpiryDate().compareTo(Instant.now()) < 0) {
            refreshTokenRepository.delete(token);
            throw new RuntimeException("Refresh token was expired. Please make a new signin request");
        }
        return token;
    }

    @Transactional
    public int deleteByStudentId(Long studentId) {
        return refreshTokenRepository.deleteByStudent(studentRepository.findById(studentId).get());
    }
}
