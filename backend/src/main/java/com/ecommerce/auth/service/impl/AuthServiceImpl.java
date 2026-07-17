package com.ecommerce.auth.service.impl;

import com.ecommerce.auth.dto.*;
import com.ecommerce.auth.entity.PasswordResetOtp;
import com.ecommerce.auth.entity.Session;
import com.ecommerce.auth.entity.User;
import com.ecommerce.auth.exception.InvalidCredentialsException;
import com.ecommerce.auth.exception.ResourceNotFoundException;
import com.ecommerce.auth.exception.UserAlreadyExistsException;
import com.ecommerce.auth.repository.PasswordResetOtpRepository;
import com.ecommerce.auth.repository.SessionRepository;
import com.ecommerce.auth.repository.UserRepository;
import com.ecommerce.auth.security.JwtTokenProvider;
import com.ecommerce.auth.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final SessionRepository sessionRepository;
    private final PasswordResetOtpRepository otpRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    private static final SecureRandom random = new SecureRandom();

    @Override
    @Transactional
    public UserDto register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new UserAlreadyExistsException("An account with this email address already exists.");
        }
        if (userRepository.existsByMobileNumber(request.getMobileNumber())) {
            throw new UserAlreadyExistsException("An account with this mobile number already exists.");
        }

        User user = User.builder()
                .fullName(request.getFullName().trim())
                .email(request.getEmail().trim().toLowerCase())
                .mobileNumber(request.getMobileNumber().trim())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        User savedUser = userRepository.save(user);
        return mapToUserDto(savedUser);
    }

    @Override
    @Transactional
    public AuthResponse login(LoginRequest request) {
        String identifier = request.getIdentifier().trim().toLowerCase();
        Optional<User> userOptional = userRepository.findByEmailOrMobileNumber(identifier, identifier);

        if (userOptional.isEmpty() || !passwordEncoder.matches(request.getPassword(), userOptional.get().getPassword())) {
            // Strict generic error message - does not reveal if email or password failed
            throw new InvalidCredentialsException("Invalid credentials");
        }

        User user = userOptional.get();
        String jwtToken = jwtTokenProvider.generateToken(user.getEmail(), user.getId());
        Date expiryDate = jwtTokenProvider.getExpirationDateFromJwt(jwtToken);
        LocalDateTime expiryTime = expiryDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();

        // Create and persist session in Sessions table
        Session session = Session.builder()
                .userId(user.getId())
                .jwtToken(jwtToken)
                .loginTime(LocalDateTime.now())
                .expiryTime(expiryTime)
                .build();

        sessionRepository.save(session);

        return AuthResponse.builder()
                .token(jwtToken)
                .tokenType("Bearer")
                .user(mapToUserDto(user))
                .message("Login successful")
                .build();
    }

    @Override
    @Transactional
    public void logout(String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        if (token != null) {
            sessionRepository.deleteByJwtToken(token);
        }
    }

    @Override
    @Transactional
    public String forgotPassword(ForgotPasswordRequest request) {
        String identifier = request.getIdentifier().trim().toLowerCase();
        User user = userRepository.findByEmailOrMobileNumber(identifier, identifier)
                .orElseThrow(() -> new ResourceNotFoundException("No user found registered with provided email/mobile."));

        // Generate mock 6-digit OTP
        String otpCode = String.format("%06d", random.nextInt(1000000));

        PasswordResetOtp otp = PasswordResetOtp.builder()
                .targetIdentifier(identifier)
                .otpCode(otpCode)
                .expiryTime(LocalDateTime.now().plusMinutes(15))
                .isUsed(false)
                .build();

        otpRepository.save(otp);

        return otpCode;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean verifyOtp(VerifyOtpRequest request) {
        String identifier = request.getIdentifier().trim().toLowerCase();
        Optional<PasswordResetOtp> otpOptional = otpRepository
                .findTopByTargetIdentifierAndIsUsedFalseOrderByCreatedAtDesc(identifier);

        if (otpOptional.isEmpty()) {
            return false;
        }

        PasswordResetOtp otp = otpOptional.get();
        return otp.getOtpCode().equals(request.getOtpCode().trim()) &&
                otp.getExpiryTime().isAfter(LocalDateTime.now());
    }

    @Override
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        VerifyOtpRequest verifyRequest = new VerifyOtpRequest();
        verifyRequest.setIdentifier(request.getIdentifier());
        verifyRequest.setOtpCode(request.getOtpCode());

        if (!verifyOtp(verifyRequest)) {
            throw new IllegalArgumentException("Invalid or expired OTP code.");
        }

        String identifier = request.getIdentifier().trim().toLowerCase();
        User user = userRepository.findByEmailOrMobileNumber(identifier, identifier)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        // Update password with BCrypt hash
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        // Mark OTP as used
        otpRepository.findTopByTargetIdentifierAndIsUsedFalseOrderByCreatedAtDesc(identifier)
                .ifPresent(otp -> {
                    otp.setUsed(true);
                    otpRepository.save(otp);
                });

        // Strictly invalidate all previous active sessions for that user
        sessionRepository.deleteByUserId(user.getId());
    }

    @Override
    @Transactional
    public void changePassword(String userEmailOrMobile, ChangePasswordRequest request) {
        User user = userRepository.findByEmailOrMobileNumber(userEmailOrMobile, userEmailOrMobile)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Current password is incorrect.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public UserDto getCurrentUser(String userEmailOrMobile) {
        User user = userRepository.findByEmailOrMobileNumber(userEmailOrMobile, userEmailOrMobile)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        return mapToUserDto(user);
    }

    private UserDto mapToUserDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .mobileNumber(user.getMobileNumber())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
