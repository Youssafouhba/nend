import { apiRequest } from '@/lib/api';
import * as T from '@/types/auth'; // Using T as a namespace for auth types

const AUTH_BASE_PATH = '/auth';

// === Authentication ===
export const login = (request: T.LoginRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/login`, { method: 'POST', body: JSON.stringify(request) });

export const register = (request: T.RegisterRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/register`, { method: 'POST', body: JSON.stringify(request) });

// === Social Logins ===
export const googleLogin = (request: T.GoogleAuthRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/google`, { method: 'POST', body: JSON.stringify(request) });

export const githubLogin = (request: T.GithubAuthRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/github`, { method: 'POST', body: JSON.stringify(request) });

export const facebookLogin = (request: T.FacebookAuthRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/facebook`, { method: 'POST', body: JSON.stringify(request) });

export const appleLogin = (request: T.AppleAuthRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/apple`, { method: 'POST', body: JSON.stringify(request) });

// === Token Management ===
export const refreshToken = (request: T.RefreshTokenRequest): Promise<T.AuthResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/refresh`, { method: 'POST', body: JSON.stringify(request) });

export const logout = (request: T.LogoutRequest): Promise<T.LogoutResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/logout`, { method: 'POST', body: JSON.stringify(request) });

// === Password Management ===
export const forgotPassword = (request: T.ForgotPasswordRequest): Promise<T.PasswordResetResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/forgot-password`, { method: 'POST', body: JSON.stringify(request) });

export const resetPassword = (request: T.ResetPasswordRequest): Promise<T.PasswordResetResponse> =>
    apiRequest(`${AUTH_BASE_PATH}/reset-password`, { method: 'POST', body: JSON.stringify(request) });