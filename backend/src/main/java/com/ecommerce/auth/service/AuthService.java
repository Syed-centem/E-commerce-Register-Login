package com.ecommerce.auth.service;

import com.ecommerce.auth.dto.*;

public interface AuthService {
    UserDto register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    void logout(String token);
    String forgotPassword(ForgotPasswordRequest request);
    boolean verifyOtp(VerifyOtpRequest request);
    void resetPassword(ResetPasswordRequest request);
    void changePassword(String userEmailOrMobile, ChangePasswordRequest request);
    UserDto getCurrentUser(String userEmailOrMobile);
}
