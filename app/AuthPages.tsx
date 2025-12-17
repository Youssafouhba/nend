'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Github, ArrowRight, Sparkles, Moon, Sun, CheckCircle } from 'lucide-react';

// Google Icon Component
const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
);

export default function AuthPages() {
    const [isLogin, setIsLogin] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        setDarkMode(savedTheme === 'dark');
    }, []);

    const toggleTheme = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        localStorage.setItem('theme', newMode ? 'dark' : 'light');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
    };

    const handleGoogleAuth = () => {
        // Handle Google authentication
        console.log('Google auth initiated');
    };

    const handleGithubAuth = () => {
        // Handle GitHub authentication
        console.log('GitHub auth initiated');
    };

    const theme = darkMode ? {
        bg: 'bg-slate-950',
        bgCard: 'bg-slate-900',
        bgInput: 'bg-slate-800',
        text: 'text-white',
        textSecondary: 'text-slate-400',
        border: 'border-slate-700',
        borderFocus: 'focus:border-blue-500',
        hover: 'hover:bg-slate-800',
    } : {
        bg: 'bg-gray-50',
        bgCard: 'bg-white',
        bgInput: 'bg-gray-50',
        text: 'text-gray-900',
        textSecondary: 'text-gray-600',
        border: 'border-gray-300',
        borderFocus: 'focus:border-blue-500',
        hover: 'hover:bg-gray-50',
    };

    return (
        <div className={`min-h-screen ${theme.bg} relative overflow-hidden transition-colors duration-300 flex items-center justify-center p-4`}
             style={{
                 '--primary-start-color': '#3b82f6',
                 '--primary-end-color': '#8b5cf6'
             } as React.CSSProperties}>

            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '700ms' }}></div>
                <div className="absolute -bottom-1/2 left-1/3 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>
            </div>

            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className={`absolute top-6 right-6 p-3 rounded-xl ${theme.bgCard} ${theme.text} border ${theme.border} hover:opacity-80 transition-all z-10 shadow-lg`}
                aria-label="Toggle theme"
            >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Back to Home */}
            <a href="/" className="absolute top-6 left-6 flex items-center space-x-2 z-10">
                <div className="p-2 rounded-xl" style={{ background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)' }}>
                    <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg hidden sm:block" style={{
                    background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
          Smart CV
        </span>
            </a>

            {/* Auth Card */}
            <div className="relative z-10 w-full max-w-md">
                <div className="relative group">
                    <div className="absolute -inset-1 rounded-3xl blur-xl opacity-30 transition"
                         style={{ background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)' }}></div>

                    <div className={`relative ${theme.bgCard} rounded-3xl shadow-2xl border ${theme.border} p-8 sm:p-10`}>
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h1 className={`text-3xl sm:text-4xl font-black ${theme.text} mb-3`}>
                                {isLogin ? 'Welcome Back' : 'Create Account'}
                            </h1>
                            <p className={theme.textSecondary}>
                                {isLogin ? 'Sign in to continue to Smart CV Orchestrator' : 'Join thousands of professionals optimizing their CVs'}
                            </p>
                        </div>

                        {/* Social Auth Buttons */}
                        <div className="space-y-3 mb-6">
                            <button
                                onClick={handleGoogleAuth}
                                className={`w-full flex items-center justify-center space-x-3 px-6 py-3.5 rounded-xl border ${theme.border} ${theme.hover} ${theme.text} font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]`}
                            >
                                <GoogleIcon />
                                <span>Continue with Google</span>
                            </button>

                            <button
                                onClick={handleGithubAuth}
                                className={`w-full flex items-center justify-center space-x-3 px-6 py-3.5 rounded-xl border ${theme.border} ${theme.hover} ${theme.text} font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]`}
                            >
                                <Github className="w-5 h-5" />
                                <span>Continue with GitHub</span>
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="relative mb-6">
                            <div className={`absolute inset-0 flex items-center`}>
                                <div className={`w-full border-t ${theme.border}`}></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                <span className={`px-4 ${theme.bgCard} ${theme.textSecondary} font-medium`}>
                  Or continue with email
                </span>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {!isLogin && (
                                <div>
                                    <label htmlFor="name" className={`block text-sm font-semibold ${theme.text} mb-2`}>
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textSecondary}`} />
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${theme.border} ${theme.bgInput} ${theme.text} ${theme.borderFocus} focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all`}
                                            placeholder="John Doe"
                                            required={!isLogin}
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label htmlFor="email" className={`block text-sm font-semibold ${theme.text} mb-2`}>
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textSecondary}`} />
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${theme.border} ${theme.bgInput} ${theme.text} ${theme.borderFocus} focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all`}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className={`block text-sm font-semibold ${theme.text} mb-2`}>
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textSecondary}`} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className={`w-full pl-12 pr-12 py-3.5 rounded-xl border ${theme.border} ${theme.bgInput} ${theme.text} ${theme.borderFocus} focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all`}
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className={`absolute right-4 top-1/2 -translate-y-1/2 ${theme.textSecondary} hover:${theme.text} transition-colors`}
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {!isLogin && (
                                <div>
                                    <label htmlFor="confirmPassword" className={`block text-sm font-semibold ${theme.text} mb-2`}>
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textSecondary}`} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${theme.border} ${theme.bgInput} ${theme.text} ${theme.borderFocus} focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all`}
                                            placeholder="••••••••"
                                            required={!isLogin}
                                        />
                                    </div>
                                </div>
                            )}

                            {isLogin && (
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className={`text-sm ${theme.textSecondary}`}>Remember me</span>
                                    </label>
                                    <a href="#forgot" className="text-sm font-semibold" style={{
                                        background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text'
                                    }}>
                                        Forgot password?
                                    </a>
                                </div>
                            )}

                            {!isLogin && (
                                <div className={`${theme.bgInput} rounded-xl p-4 space-y-2`}>
                                    <p className={`text-sm font-semibold ${theme.text} mb-2`}>Password must contain:</p>
                                    <div className="flex items-center space-x-2">
                                        <CheckCircle className={`w-4 h-4 ${formData.password.length >= 8 ? 'text-green-500' : theme.textSecondary}`} />
                                        <span className={`text-sm ${formData.password.length >= 8 ? 'text-green-500' : theme.textSecondary}`}>
                      At least 8 characters
                    </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <CheckCircle className={`w-4 h-4 ${/[A-Z]/.test(formData.password) ? 'text-green-500' : theme.textSecondary}`} />
                                        <span className={`text-sm ${/[A-Z]/.test(formData.password) ? 'text-green-500' : theme.textSecondary}`}>
                      One uppercase letter
                    </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <CheckCircle className={`w-4 h-4 ${/[0-9]/.test(formData.password) ? 'text-green-500' : theme.textSecondary}`} />
                                        <span className={`text-sm ${/[0-9]/.test(formData.password) ? 'text-green-500' : theme.textSecondary}`}>
                      One number
                    </span>
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="group relative w-full"
                            >
                                <div className="absolute -inset-0.5 rounded-xl blur opacity-75 group-hover:opacity-100 transition"
                                     style={{ background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)' }}></div>
                                <div className="relative w-full text-white px-6 py-4 rounded-xl font-bold transition flex items-center justify-center space-x-2"
                                     style={{ background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)' }}>
                                    <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                                </div>
                            </button>
                        </form>

                        {/* Toggle Auth Mode */}
                        <div className={`mt-6 text-center ${theme.textSecondary}`}>
                            <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
                            {' '}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="font-semibold hover:underline"
                                style={{
                                    background: 'linear-gradient(135deg, var(--primary-start-color) 0%, var(--primary-end-color) 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}
                            >
                                {isLogin ? 'Sign up' : 'Sign in'}
                            </button>
                        </div>

                        {/* Terms */}
                        {!isLogin && (
                            <p className={`mt-6 text-xs text-center ${theme.textSecondary}`}>
                                By creating an account, you agree to our{' '}
                                <a href="#terms" className="underline hover:text-blue-500">Terms of Service</a>
                                {' '}and{' '}
                                <a href="#privacy" className="underline hover:text-blue-500">Privacy Policy</a>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}