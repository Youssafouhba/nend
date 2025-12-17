// API service for authentication endpoints matching the Java Spring Boot backend

export interface GoogleAuthRequest {
    idToken:string;
    userType: string;
    acceptTerms: boolean;
    acceptPrivacy: boolean;
}
export interface LoginRequest {
    email: string
    password: string
}

export interface RegisterRequest {
    email: string
    password: string
    firstName?: string
    lastName?: string
}

export interface OtpRequest {
    phoneNumber: string
}

export interface OtpVerificationRequest {
    phoneNumber: string
    code: string
}

export interface GithubAuthRequest {
    code: string
    userType: string
    acceptTerms: boolean
    acceptPrivacy: boolean
}

export interface FacebookAuthRequest {
    accessToken: string;
    userType: string;
    acceptTerms: boolean;
    acceptPrivacy: boolean;
}

export interface AppleAuthRequest {
    idToken: string
}

export interface EmailVerificationRequest {
    email: string
}

export interface EmailVerificationCodeRequest {
    email: string
    code: string
}

export interface RefreshTokenRequest {
    refreshToken: string
}

export interface LogoutRequest {
    token: string
}

export interface ForgotPasswordRequest {
    email: string
}

export interface ResetPasswordRequest {
    email: string
    code: string
    newPassword: string
}

export interface AuthResponse {
    success: boolean
    message: string
    token?: string
    refreshToken?: string
    user?: {
        id: string
        email: string
        firstName?: string
        lastName?: string
        verified?: boolean
    }
}

export interface OtpResponse {
    success: boolean
    message: string
    expiresIn?: number
}

export interface VerificationResponse {
    success: boolean
    message: string
}

export interface PasswordResetResponse {
    success: boolean
    message: string
}

export interface LogoutResponse {
    success: boolean
    message: string
}

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://58afb570a495.ngrok-free.app/api/v1/auth"

class AuthAPI {
    private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
        const url = `${API_BASE_URL}${endpoint}`

        const config: RequestInit = {
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
            ...options,
        }

        try {
            const response = await fetch(url, config)
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || "Une erreur est survenue")
            }

            return data
        } catch (error) {
            if (error instanceof Error) {
                throw error
            }
            throw new Error("Erreur de connexion au serveur")
        }
    }

    // Authentication endpoints
    async login(request: LoginRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/login", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async register(request: RegisterRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/register", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    // OTP endpoints
    async sendOtp(request: OtpRequest): Promise<OtpResponse> {
        return this.makeRequest<OtpResponse>("/otp/send", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async verifyOtp(request: OtpVerificationRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/otp/verify", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    // Social authentication endpoints
    async googleLogin(request: GoogleAuthRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/google", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async githubLogin(request: GithubAuthRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/github", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async facebookLogin(request: FacebookAuthRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/facebook", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async appleLogin(request: AppleAuthRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/apple", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    // Email verification endpoints
    async sendEmailVerification(request: EmailVerificationRequest): Promise<VerificationResponse> {
        return this.makeRequest<VerificationResponse>("/verify/email/send", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async verifyEmail(request: EmailVerificationCodeRequest): Promise<VerificationResponse> {
        return this.makeRequest<VerificationResponse>("/verify/email", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    // Token management
    async refreshToken(request: RefreshTokenRequest): Promise<AuthResponse> {
        return this.makeRequest<AuthResponse>("/refresh", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async logout(request: LogoutRequest): Promise<LogoutResponse> {
        return this.makeRequest<LogoutResponse>("/logout", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    // Password reset endpoints
    async forgotPassword(request: ForgotPasswordRequest): Promise<PasswordResetResponse> {
        return this.makeRequest<PasswordResetResponse>("/forgot-password", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }

    async resetPassword(request: ResetPasswordRequest): Promise<PasswordResetResponse> {
        return this.makeRequest<PasswordResetResponse>("/reset-password", {
            method: "POST",
            body: JSON.stringify(request),
        })
    }
}

// Export singleton instance
export const authAPI = new AuthAPI()
