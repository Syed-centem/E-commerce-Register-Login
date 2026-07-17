package com.ecommerce.auth.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {

    @NotBlank(message = "Email or Mobile number is required")
    private String identifier; // Email or Mobile Number

    @NotBlank(message = "Password is required")
    private String password;
}
