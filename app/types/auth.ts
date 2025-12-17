import { User } from './index';

// =================================
// REQUEST INTERFACES
// =================================

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    userType: string;
    acceptTerms: boolean;
    acceptPrivacy: boolean;
}

export interface GoogleAuthRequest {
    idToken: string;
    userType: string;
    acceptTerms: boolean;
    acceptPrivacy: boolean;
}

export interface GithubAuthRequest {
    code: string;
    userType: string;
    acceptTerms: boolean;
    acceptPrivacy: boolean;
}

export interface FacebookAuthRequest {
    accessToken: string;
    userType: string;
    acceptTerms: boolean;
    acceptPrivacy: boolean;
}

export interface AppleAuthRequest {
    idToken: string;
}

export interface RefreshTokenRequest {
    refreshToken: string;
}

export interface LogoutRequest {
    token: string;
}

export interface ForgotPasswordRequest {
    email: string;
}

export interface ResetPasswordRequest {
    email: string;
    code: string;
    newPassword: string;
}

// =================================
// RESPONSE INTERFACES
// =================================

export interface AuthResponse {
    success: boolean;
    message: string;
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
    user?: User;
    isFirstLogin?: boolean;
    requiredSteps?: string[];
}

export interface VerificationResponse {
    success: boolean;
    message: string;
}

export interface PasswordResetResponse {
    success: boolean;
    message: string;
}

export interface LogoutResponse {
    success: boolean;
    message: string;
}