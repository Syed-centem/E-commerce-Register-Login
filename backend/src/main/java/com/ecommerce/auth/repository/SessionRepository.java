package com.ecommerce.auth.repository;

import com.ecommerce.auth.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    Optional<Session> findByJwtToken(String jwtToken);
    List<Session> findByUserId(Long userId);
    void deleteByJwtToken(String jwtToken);
    void deleteByUserId(Long userId);
}
