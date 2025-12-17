'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, Sun, Moon, Mail, Lock, User, Github, Loader2 } from 'lucide-react';
import { useAuth } from "@/hooks/use-auth";
import { authAPI } from "@/lib/auth-api";
import { useRouter ,useSearchParams } from "next/navigation";
import Script from 'next/script';

declare global {
    interface Window {
        google: any;
    }
}

export default function RegisterPage() {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
    const [googleScriptLoaded, setGoogleScriptLoaded] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        acceptTerms: false
    });
    const [errors, setErrors] = useState<{[key: string]: string}>({});
    const searchParams = useSearchParams(); // Hook pour lire les paramètres de l'URL

    const { setUser } = useAuth();
    const router = useRouter();
    const googleButtonRef = useRef<HTMLDivElement>(null);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    const handleSocialAuth = async (provider: "google" | "github", idToken: string) => {
        setLoadingProvider(provider);

        try {
            let response;

            switch (provider) {
                case "google":
                    response = await authAPI.googleLogin({
                        idToken: idToken,
                        userType: "CLIENT",
                        acceptTerms: true,
                        acceptPrivacy: true
                    });
                    break;
                case "github":
                    // On envoie le code reçu de GitHub à notre backend (simulé ici)
                    response = await authAPI.githubLogin({
                        code: idToken,
                        userType: "CLIENT",
                        acceptTerms: true,
                        acceptPrivacy: true
                    });
                    break;
            }

            if (response.success && response.user) {
                setUser(response.user);
                router.push("/dashboard");
            } else {
                throw new Error(response.message || "Authentication failed");
            }
        } catch (error) {
            console.error(`${provider} auth error:`, error);
            setErrors({ general: error instanceof Error ? error.message : "Authentication failed" });
        } finally {
            setLoadingProvider(null);
        }
    };

    const handleGithubRedirect = () => {
        setLoadingProvider('github');
        const githubClientId = "Iv23liuTmQtLv4KBBuyA";
        if (!githubClientId) {
            setErrors({ general: "GitHub Client ID is not configured." });
            setLoadingProvider(null);
            return;
        }
        const redirectUri = window.location.origin + '/register'; // Redirige vers la même page
        const scope = 'read:user user:email';

        const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${githubClientId}&redirect_uri=${redirectUri}&scope=${scope}`;

        // Rediriger l'utilisateur vers GitHub
        window.location.href = githubAuthUrl;
    };


    useEffect(() => {
        const githubCode = searchParams.get('code');
        if (githubCode && !loadingProvider) {
            handleSocialAuth('github', githubCode);
            // Optionnel : nettoyer l'URL pour enlever le code
            router.replace('/register', undefined);
        }
    }, [searchParams]);

    // Initialize Google Sign-In when script loads
    useEffect(() => {
        if (!googleScriptLoaded || !window.google || !googleButtonRef.current) return;

        try {
            window.google.accounts.id.initialize({
                client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "849477178253-8df0l2eq7j3kgnu846jfvg2g72dtp1qt.apps.googleusercontent.com",
                callback: (response: any) => {
                    const idToken = response.credential;
                    handleSocialAuth('google', idToken);
                },
                itp_support: true,
            });

            // Render the Google button
            window.google.accounts.id.renderButton(
                googleButtonRef.current,
                {
                    theme: isDarkMode ? "filled_black" : "outline",
                    size: "large",
                    type: "standard",
                    text: "continue_with",
                    width: googleButtonRef.current.offsetWidth,
                    logo_alignment: "left"
                }
            );
        } catch (error) {
            console.error("Google Sign-In initialization error:", error);
        }
    }, [googleScriptLoaded, isDarkMode]);

    const handleCustomGoogleLogin = () => {
        if (window.google) {
            window.google.accounts.id.prompt();
        } else {
            setErrors({ general: "Google Sign-In is not loaded yet. Please try again." });
        }
    };

    const validateForm = () => {
        const newErrors: {[key: string]: string} = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        if (!formData.acceptTerms) {
            newErrors.acceptTerms = "You must accept the terms";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleEmailRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoadingProvider('email');

        try {
            const response = await authAPI.register({
                name: formData.fullName,
                email: formData.email,
                password: formData.password,
                userType: "CLIENT",
                acceptTerms: formData.acceptTerms,
                acceptPrivacy: formData.acceptTerms
            });

            if (response.success && response.user) {
                setUser(response.user);
                router.push("/dashboard");
            } else {
                throw new Error(response.message || "Registration failed");
            }
        } catch (error) {
            console.error("Registration error:", error);
            setErrors({ general: error instanceof Error ? error.message : "Registration failed" });
        } finally {
            setLoadingProvider(null);
        }
    };

    const gradientTextClasses = isDarkMode
        ? "bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        : "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent";

    const gradientBgClasses = "bg-gradient-to-r from-blue-500 to-purple-600";

    return (
        <>
            {/* Load Google Identity Services */}
            <Script
                src="https://accounts.google.com/gsi/client"
                onLoad={() => setGoogleScriptLoaded(true)}
                onError={() => setErrors({ general: "Failed to load Google Sign-In" })}
            />

            <div className={`${isDarkMode ? 'dark bg-slate-950' : 'bg-gray-50'} relative min-h-screen overflow-hidden transition-colors duration-300`}>
                {/* Decorative background elements */}
                <div className="pointer-events-none fixed inset-0 overflow-hidden">
                    <div className={`absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'} blur-3xl`}></div>
                    <div className={`absolute -bottom-1/2 -left-1/4 h-[800px] w-[800px] rounded-full ${isDarkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'} blur-3xl`}></div>
                </div>

                {/* Navigation */}
                <nav className={`fixed z-50 w-full border-b ${isDarkMode ? 'border-slate-800 bg-slate-950/80' : 'border-gray-200 bg-white/80'} backdrop-blur-xl transition-colors duration-300`}>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <a href="/" className="inline-flex items-center space-x-3">
                                <div className={`rounded-xl p-2 ${gradientBgClasses}`}>
                                    <Sparkles className="h-6 w-6 text-white"/>
                                </div>
                                <span className={`text-xl font-bold ${gradientTextClasses}`}>Smart CV Orchestrator</span>
                            </a>
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={toggleTheme}
                                    className={`rounded-lg p-2 transition-all ${isDarkMode ? 'bg-slate-800 text-blue-400 hover:bg-slate-700' : 'bg-gray-200 text-blue-600 hover:bg-gray-300'}`}
                                    aria-label="Toggle theme"
                                >
                                    {isDarkMode ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
                                </button>
                                <a href="/login" className="group relative hidden sm:block">
                                    <div className={`absolute -inset-0.5 rounded-lg opacity-75 blur transition group-hover:opacity-100 ${gradientBgClasses}`}></div>
                                    <div className={`relative rounded-lg px-6 py-2 transition ${isDarkMode ? 'bg-slate-950 group-hover:bg-transparent' : 'bg-gray-50 group-hover:bg-transparent'}`}>
                                        <span className={`font-semibold ${gradientTextClasses}`}>Sign In</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Registration Form Section */}
                <main>
                    <section className="relative px-4 py-32 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
                        <div className="relative z-10 w-full max-w-md">
                            <div className="text-center mb-8">
                                <h2 className={`text-4xl font-black mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Create Account
                                </h2>
                                <p className={isDarkMode ? 'text-slate-300' : 'text-gray-600'}>
                                    Start optimizing your CV today
                                </p>
                            </div>

                            <div className={`rounded-3xl border p-8 bg-gradient-to-br ${isDarkMode ? 'border-slate-700 from-slate-900 to-slate-800' : 'border-gray-200 from-white to-gray-50'}`}>
                                {/* Error Message */}
                                {errors.general && (
                                    <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                                        <p className="text-sm text-red-500">{errors.general}</p>
                                    </div>
                                )}

                                {/* Social Login Buttons */}
                                <div className="space-y-3 mb-6">


                                    {/* Fallback Custom Google Button */}


                                    <button
                                        disabled={loadingProvider === 'google'}
                                        className={`w-full flex items-center justify-center space-x-3 rounded-xl border px-6 py-3 font-semibold transition ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'} disabled:opacity-50 disabled:cursor-not-allowed`}
                                    >
                                        {loadingProvider === 'google' ? (
                                            <Loader2 className="h-5 w-5 animate-spin"/>
                                        ) : (
                                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                                                <path fill="#4285F4"
                                                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                                <path fill="#34A853"
                                                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                                <path fill="#FBBC05"
                                                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                                <path fill="#EA4335"
                                                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                            </svg>
                                        )}
                                        <span>Continue with Google</span>
                                        {/* Google Sign-In Button - Native */}
                                        <div ref={googleButtonRef} className="absolute opacity-0 w-full"></div>
                                    </button>


                                    {/* GitHub Button */}
                                    <button
                                        onClick={handleGithubRedirect}
                                        disabled={loadingProvider === 'github'}
                                        className={`w-full flex items-center justify-center space-x-3 rounded-xl border px-6 py-3 font-semibold transition ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'} disabled:opacity-50 disabled:cursor-not-allowed`}
                                    >
                                        {loadingProvider === 'github' ? (
                                            <Loader2 className="h-5 w-5 animate-spin"/>
                                        ) : (
                                            <Github className="h-5 w-5"/>
                                        )}
                                        <span>Continue with GitHub</span>
                                    </button>
                                </div>

                                <div className="relative my-6">
                                    <div className={`absolute inset-0 flex items-center`}>
                                        <div
                                            className={`w-full border-t ${isDarkMode ? 'border-slate-700' : 'border-gray-300'}`}></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span
                                            className={`px-2 ${isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-gray-500'}`}>Or register with email</span>
                                    </div>
                                </div>

                                {/* Registration Form */}
                                <form className="space-y-4" onSubmit={handleEmailRegister}>
                                    <div>
                                        <label
                                            className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                                            Full Name
                                        </label>
                                        <div className="relative">
                                            <User className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}/>
                                            <input
                                                type="text"
                                                placeholder="John Doe"
                                                value={formData.fullName}
                                                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                                className={`w-full rounded-xl border px-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white placeholder-slate-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'} ${errors.fullName ? 'border-red-500' : ''}`}
                                            />
                                        </div>
                                        {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                                            Email Address
                                        </label>
                                        <div className="relative">
                                            <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}/>
                                            <input
                                                type="email"
                                                placeholder="you@example.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                className={`w-full rounded-xl border px-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white placeholder-slate-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'} ${errors.email ? 'border-red-500' : ''}`}
                                            />
                                        </div>
                                        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                                            Password
                                        </label>
                                        <div className="relative">
                                            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}/>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                value={formData.password}
                                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                                className={`w-full rounded-xl border px-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white placeholder-slate-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'} ${errors.password ? 'border-red-500' : ''}`}
                                            />
                                        </div>
                                        {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
                                    </div>

                                    <div className="flex items-start space-x-2">
                                        <input
                                            type="checkbox"
                                            checked={formData.acceptTerms}
                                            onChange={(e) => setFormData({...formData, acceptTerms: e.target.checked})}
                                            className={`mt-1 rounded ${isDarkMode ? 'border-slate-600' : 'border-gray-300'} ${errors.acceptTerms ? 'border-red-500' : ''}`}
                                        />
                                        <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                                            I agree to the{' '}
                                            <a href="#" className={`font-medium ${gradientTextClasses} hover:underline`}>Terms of Service</a>
                                            {' '}and{' '}
                                            <a href="#" className={`font-medium ${gradientTextClasses} hover:underline`}>Privacy Policy</a>
                                        </span>
                                    </div>
                                    {errors.acceptTerms && <p className="text-xs text-red-500">{errors.acceptTerms}</p>}

                                    <button
                                        type="submit"
                                        disabled={loadingProvider === 'email'}
                                        className={`w-full rounded-xl py-3 font-bold text-white transition ${gradientBgClasses} hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2`}
                                    >
                                        {loadingProvider === 'email' && <Loader2 className="h-5 w-5 animate-spin" />}
                                        <span>Create Account</span>
                                    </button>
                                </form>

                                <p className={`mt-6 text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                                    Already have an account?{' '}
                                    <a href="/login" className={`font-semibold ${gradientTextClasses} hover:underline`}>
                                        Sign in
                                    </a>
                                </p>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}