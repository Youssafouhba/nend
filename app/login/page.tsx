'use client';

import React, { useState } from 'react';
import { Sparkles, Sun, Moon, Menu, X, Mail, Lock, Github } from 'lucide-react';

// NOTE for Next.js users: Replace all `<a>` tags with `<Link>` from `next/link` for client-side navigation.

export default function LoginPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(true);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    const gradientTextClasses = isDarkMode
        ? "bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        : "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent";

    const gradientBgClasses = "bg-gradient-to-r from-blue-500 to-purple-600";

    return (
        <div className={`${isDarkMode ? 'dark bg-slate-950' : 'bg-gray-50'} relative min-h-screen overflow-hidden transition-colors duration-300`}>

            {/* Decorative background elements */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className={`absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'} blur-3xl`}></div>
                <div className={`absolute -bottom-1/2 -left-1/4 h-[800px] w-[800px] rounded-full ${isDarkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'} blur-3xl`}></div>
            </div>

            {/* Simplified Navigation for Auth Pages */}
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
                            <a href="/register" className="group relative hidden sm:block">
                                <div className={`absolute -inset-0.5 rounded-lg opacity-75 blur transition group-hover:opacity-100 ${gradientBgClasses}`}></div>
                                <div className={`relative rounded-lg px-6 py-2 transition ${isDarkMode ? 'bg-slate-950 group-hover:bg-transparent' : 'bg-gray-50 group-hover:bg-transparent'}`}>
                                    <span className={`font-semibold ${gradientTextClasses}`}>Sign Up</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Login Form Section */}
            <main>
                <section className="relative px-4 py-32 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
                    <div className="relative z-10 w-full max-w-md">
                        <div className="text-center mb-8">
                            <h2 className={`text-4xl font-black mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Welcome Back
                            </h2>
                            <p className={isDarkMode ? 'text-slate-300' : 'text-gray-600'}>
                                Sign in to continue to Smart CV Orchestrator
                            </p>
                        </div>

                        <div className={`rounded-3xl border p-8 bg-gradient-to-br ${isDarkMode ? 'border-slate-700 from-slate-900 to-slate-800' : 'border-gray-200 from-white to-gray-50'}`}>
                            {/* Social Login Buttons */}
                            <div className="space-y-3 mb-6">
                                <button className={`w-full flex items-center justify-center space-x-3 rounded-xl border px-6 py-3 font-semibold transition ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'}`}>
                                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                    <span>Continue with Google</span>
                                </button>

                                <button className={`w-full flex items-center justify-center space-x-3 rounded-xl border px-6 py-3 font-semibold transition ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white hover:bg-slate-700' : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'}`}>
                                    <Github className="h-5 w-5"/>
                                    <span>Continue with GitHub</span>
                                </button>
                            </div>

                            <div className="relative my-6">
                                <div className={`absolute inset-0 flex items-center ${isDarkMode ? 'border-slate-700' : 'border-gray-300'}`}>
                                    <div className={`w-full border-t ${isDarkMode ? 'border-slate-700' : 'border-gray-300'}`}></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className={`px-2 ${isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-gray-500'}`}>Or continue with email</span>
                                </div>
                            </div>

                            {/* Email Login Form */}
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}/>
                                        <input
                                            type="email"
                                            placeholder="you@example.com"
                                            className={`w-full rounded-xl border px-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white placeholder-slate-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'}`}
                                        />
                                    </div>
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
                                            className={`w-full rounded-xl border px-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'border-slate-600 bg-slate-800 text-white placeholder-slate-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'}`}
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center space-x-2">
                                        <input type="checkbox" className={`rounded ${isDarkMode ? 'border-slate-600' : 'border-gray-300'}`}/>
                                        <span className={isDarkMode ? 'text-slate-300' : 'text-gray-600'}>Remember me</span>
                                    </label>
                                    <a href="#" className={`font-medium ${gradientTextClasses} hover:underline`}>
                                        Forgot password?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    className={`w-full rounded-xl py-3 font-bold text-white transition ${gradientBgClasses} hover:opacity-90`}
                                >
                                    Sign In
                                </button>
                            </form>

                            <p className={`mt-6 text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                                Don't have an account?{' '}
                                <a href="/register" className={`font-semibold ${gradientTextClasses} hover:underline`}>
                                    Sign up
                                </a>
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
