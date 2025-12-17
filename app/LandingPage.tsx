'use client';

import React, { useState } from 'react';
import { Sparkles, Sun, Moon, Menu, X, Zap, ArrowRight, Star, CheckCircle, Target } from 'lucide-react';

// This is the main landing page, which users will see when they visit your root URL ("/").

export default function LandingPage() {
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

                        <div className="hidden items-center space-x-8 md:flex">
                            <a href="#features" className={`transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>Features</a>
                            <a href="#" className={`transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>Pricing</a>
                            <a href="#" className={`transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>About</a>
                            <a href="/login" className={`transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>Login</a>
                            <button
                                onClick={toggleTheme}
                                className={`rounded-lg p-2 transition-all ${isDarkMode ? 'bg-slate-800 text-blue-400 hover:bg-slate-700' : 'bg-gray-200 text-blue-600 hover:bg-gray-300'}`}
                                aria-label="Toggle theme"
                            >
                                {isDarkMode ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
                            </button>
                            <a href="/register" className="group relative">
                                <div className={`absolute -inset-0.5 rounded-lg opacity-75 blur transition group-hover:opacity-100 ${gradientBgClasses}`}></div>
                                <div className={`relative rounded-lg px-6 py-2 transition ${isDarkMode ? 'bg-slate-950 group-hover:bg-transparent' : 'bg-gray-50 group-hover:bg-transparent'}`}>
                                    <span className={`font-semibold ${gradientTextClasses}`}>Get Started</span>
                                </div>
                            </a>
                        </div>

                        <button
                            className={isDarkMode ? 'text-white md:hidden' : 'text-gray-900 md:hidden'}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                        </button>
                    </div>

                    {mobileMenuOpen && (
                        <div className={`space-y-4 rounded-b-2xl py-4 backdrop-blur-xl md:hidden ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
                            <a href="#features" className={`block w-full text-left px-4 py-2 transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>Features</a>
                            <a href="#" className={`block w-full text-left px-4 py-2 transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>Pricing</a>
                            <a href="#" className={`block w-full text-left px-4 py-2 transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>About</a>
                            <a href="/login" className={`block w-full text-left px-4 py-2 transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>Login</a>
                            <button
                                onClick={toggleTheme}
                                className={`flex w-full items-center space-x-2 px-4 py-2 transition-colors ${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}
                            >
                                {isDarkMode ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
                                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                            </button>
                            <a href="/register" className={`mx-4 block w-auto rounded-lg px-6 py-2 text-center font-semibold text-white transition ${gradientBgClasses}`}>
                                Get Started
                            </a>
                        </div>
                    )}
                </div>
            </nav>

            <main>
                {/* Hero Section */}
                <section className="relative px-4 pb-20 pt-32 sm:px-6 lg:px-8">
                    <div className="relative z-10 mx-auto max-w-7xl">
                        <div className="text-center">
                            <div className={`mb-8 inline-flex items-center space-x-2 rounded-full border px-5 py-2.5 backdrop-blur-sm ${isDarkMode ? 'border-slate-700 bg-blue-500/10' : 'border-gray-300 bg-blue-500/5'}`}>
                                <Zap className="h-4 w-4 text-yellow-400"/>
                                <span className={`text-sm font-semibold ${gradientTextClasses}`}>Powered by Spring AI + n8n</span>
                            </div>

                            <h1 className={`mb-6 text-5xl font-black leading-tight md:text-7xl lg:text-8xl ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Transform Your CV<br/>
                                <span className={gradientTextClasses}>For Every Job</span>
                            </h1>

                            <p className={`mx-auto mb-12 max-w-3xl text-xl leading-relaxed md:text-2xl ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                                AI-powered CV optimization that automatically adapts your resume for each job application.
                                Stand out with <span className={`font-semibold ${gradientTextClasses}`}>intelligent analysis</span> and <span className={`font-semibold ${gradientTextClasses}`}>automated workflows</span>.
                            </p>

                            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6">
                                <a href="/register" className="group relative">
                                    <div className={`absolute -inset-1 rounded-xl opacity-75 blur-lg transition group-hover:opacity-100 ${gradientBgClasses}`}></div>
                                    <div className={`relative flex items-center space-x-2 rounded-xl px-10 py-4 font-bold text-white shadow-2xl transition ${gradientBgClasses}`}>
                                        <span>Start Free Trial</span>
                                        <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1"/>
                                    </div>
                                </a>
                                <a href="#features" className={`group flex items-center space-x-2 rounded-xl border px-10 py-4 font-semibold backdrop-blur-sm transition ${isDarkMode ? 'border-slate-700 bg-slate-800/50 text-white hover:bg-slate-700' : 'border-gray-300 bg-white/50 text-gray-900 hover:bg-white'}`}>
                                    <span>Watch Demo</span>
                                    <Star className="h-5 w-5 text-yellow-400"/>
                                </a>
                            </div>

                            <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-8">
                                <div className="text-center">
                                    <div className={`mb-2 text-4xl font-bold ${gradientTextClasses}`}>10k+</div>
                                    <div className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>CVs Optimized</div>
                                </div>
                                <div className="text-center">
                                    <div className={`mb-2 text-4xl font-bold ${gradientTextClasses}`}>95%</div>
                                    <div className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Success Rate</div>
                                </div>
                                <div className="text-center">
                                    <div className={`mb-2 text-4xl font-bold ${gradientTextClasses}`}>24/7</div>
                                    <div className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>AI Support</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="relative px-4 py-32 sm:px-6 lg:px-8">
                    <div className="relative z-10 mx-auto max-w-7xl">
                        <div className="mb-20 text-center">
                            <h2 className={`mb-6 text-5xl font-black md:text-6xl ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Everything You Need to<br/>
                                <span className={gradientTextClasses}>Land Your Dream Job</span>
                            </h2>
                            <p className={`mx-auto max-w-3xl text-xl leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                                Powerful features designed to give you a competitive edge in today's job market.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="group relative">
                                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-500 opacity-20 blur-xl transition group-hover:opacity-40"></div>
                                <div className={`relative rounded-3xl border p-10 transition bg-gradient-to-br ${isDarkMode ? 'border-slate-700 from-slate-900 to-slate-800 hover:border-green-500/50' : 'border-gray-200 from-white to-gray-50 hover:border-green-500/50'}`}>
                                    <div className="mb-6 w-fit rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 p-3">
                                        <CheckCircle className="h-10 w-10 text-white"/>
                                    </div>
                                    <h3 className={`mb-4 text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Smart Content Analysis</h3>
                                    <p className={`mb-6 text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                                        Our AI analyzes your CV to extract key skills, experiences, and achievements. It understands context and relevance to match job requirements perfectly.
                                    </p>
                                </div>
                            </div>

                            <div className="group relative">
                                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 opacity-20 blur-xl transition group-hover:opacity-40"></div>
                                <div className={`relative rounded-3xl border p-10 transition bg-gradient-to-br ${isDarkMode ? 'border-slate-700 from-slate-900 to-slate-800 hover:border-purple-500/50' : 'border-gray-200 from-white to-gray-50 hover:border-purple-500/50'}`}>
                                    <div className="mb-6 w-fit rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 p-3">
                                        <Target className="h-10 w-10 text-white"/>
                                    </div>
                                    <h3 className={`mb-4 text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Targeted Customization</h3>
                                    <p className={`mb-6 text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                                        Generate tailored CV versions for specific job postings. Each version emphasizes the most relevant skills and experiences for that particular role.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="relative px-4 py-32 sm:px-6 lg:px-8">
                    <div className="relative z-10 mx-auto max-w-5xl">
                        <div className="group relative">
                            <div className={`absolute -inset-1 rounded-3xl opacity-30 blur-2xl transition group-hover:opacity-50 ${gradientBgClasses}`}></div>
                            <div className={`relative rounded-3xl border p-16 text-center bg-gradient-to-br ${isDarkMode ? 'border-slate-700 from-slate-900 to-slate-800' : 'border-gray-200 from-white to-gray-50'}`}>
                                <h2 className={`mb-6 text-4xl font-black md:text-5xl ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Ready to Transform Your<br/>
                                    <span className={gradientTextClasses}>Career Journey?</span>
                                </h2>
                                <p className={`mx-auto mb-10 max-w-2xl text-xl ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                                    Join thousands of professionals who have already optimized their CVs and landed their dream jobs.
                                </p>
                                <a href="/register" className="group relative inline-flex">
                                    <div className={`absolute -inset-1 rounded-xl opacity-75 blur-lg transition group-hover:opacity-100 ${gradientBgClasses}`}></div>
                                    <div className={`relative flex items-center space-x-3 rounded-xl px-12 py-5 text-lg font-bold text-white transition ${gradientBgClasses}`}>
                                        <span>Start Your Free Trial Now</span>
                                        <ArrowRight className="h-6 w-6 transition group-hover:translate-x-2"/>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className={`relative border-t px-4 py-12 sm:px-6 lg:px-8 ${isDarkMode ? 'border-slate-800' : 'border-gray-200'}`}>
                <div className="mx-auto max-w-7xl text-center">
                    <div className="mb-4 flex items-center justify-center space-x-3">
                        <div className={`rounded-xl p-2 ${gradientBgClasses}`}>
                            <Sparkles className="h-5 w-5 text-white"/>
                        </div>
                        <span className={`text-lg font-bold ${gradientTextClasses}`}>Smart CV Orchestrator</span>
                    </div>
                    <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>© 2025 Smart CV Orchestrator. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
