"use client"

import React, { useState } from 'react';
import { Bell, Search, User, LogOut, Settings, ChevronDown, Sun, Moon } from "lucide-react"

interface HeaderProps {
    title: string
    description?: string
    userName?: string
    userEmail?: string
    userAvatar?: string
    notificationCount?: number
    onLogout?: () => void
    onProfileClick?: () => void
    onSettingsClick?: () => void
    isDarkMode?: boolean
    onThemeToggle?: () => void
}

export function Header({
                           title,
                           description,
                           userName = "John Doe",
                           userEmail = "john@example.com",
                           userAvatar,
                           notificationCount = 0,
                           onLogout,
                           onProfileClick,
                           onSettingsClick,
                            onThemeToggle,
                           isDarkMode = true
                       }: HeaderProps) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState('home'); // 'home', 'login', 'register'

    const navigateTo = (page: string) => {
        setCurrentPage(page);
    };
    const notifications = [
        { id: 1, title: "CV Optimization Complete", message: "Your CV has been successfully optimized for Software Engineer position", time: "2 min ago", unread: true },
        { id: 2, title: "New Job Match", message: "5 new jobs match your profile", time: "1 hour ago", unread: true },
        { id: 3, title: "Application Update", message: "Your application to Google has been viewed", time: "3 hours ago", unread: false },
    ];

    const bgColor = isDarkMode ? 'bg-slate-900' : 'bg-white';
    const borderColor = isDarkMode ? 'border-slate-800' : 'border-gray-200';
    const textColor = isDarkMode ? 'text-white' : 'text-gray-900';
    const textSecondary = isDarkMode ? 'text-slate-400' : 'text-gray-600';
    const hoverBg = isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100';
    const inputBg = isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-300';
    const dropdownBg = isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200';

    const logOut = () => {
        navigateTo('home');
    }
    return (
        <div className={`sticky top-0  z-40 flex h-18 items-center justify-between border-b ${borderColor} ${bgColor} px-4 md:px-8 backdrop-blur-xl bg-opacity-95 transition-colors duration-300`}>
            {/* Left Section - Title */}
            <div className="flex-1">
                <h1 className={`text-xl font-bold ${textColor}`}>{title}</h1>
                {description && <p className={`text-sm ${textSecondary} hidden md:block`}>{description}</p>}
            </div>

            {/* Right Section - Search, Notifications, Profile */}
            <div className="flex items-center gap-3 md:gap-4">
                {/* Search Bar */}
                <div className="relative hidden md:block w-64 lg:w-80">
                    <Search className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${textSecondary}`} />
                    <input
                        type="text"
                        placeholder="Search CVs, jobs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2 rounded-lg border ${inputBg} ${textColor} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
                    />
                </div>

                {/* Mobile Search Button */}
                <button className={`md:hidden p-2 rounded-lg ${hoverBg} transition`}>
                    <Search className={`h-5 w-5 ${textSecondary}`} />
                </button>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                        className={`relative p-2 rounded-lg ${hoverBg} transition`}
                    >
                        <Bell className={`h-5 w-5 ${textSecondary}`} />
                        {notificationCount > 0 && (
                            <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {notificationCount}
              </span>
                        )}
                    </button>

                    {/* Notifications Dropdown */}
                    {isNotificationOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsNotificationOpen(false)}
                            ></div>
                            <div className={`absolute right-0 mt-2 w-80 rounded-xl border ${dropdownBg} shadow-2xl z-50 overflow-hidden`}>
                                <div className={`p-4 border-b ${borderColor}`}>
                                    <h3 className={`font-semibold ${textColor}`}>Notifications</h3>
                                    <p className={`text-xs ${textSecondary}`}>{notificationCount} unread</p>
                                </div>
                                <div className="max-h-96 overflow-y-auto">
                                    {notifications.map((notif) => (
                                        <div
                                            key={notif.id}
                                            className={`p-4 border-b ${borderColor} ${hoverBg} cursor-pointer transition ${notif.unread ? (isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50') : ''}`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <p className={`font-medium text-sm ${textColor}`}>{notif.title}</p>
                                                    <p className={`text-xs ${textSecondary} mt-1`}>{notif.message}</p>
                                                </div>
                                                {notif.unread && (
                                                    <div className="h-2 w-2 bg-blue-500 rounded-full mt-1 ml-2"></div>
                                                )}
                                            </div>
                                            <p className={`text-xs ${textSecondary} mt-2`}>{notif.time}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className={`p-3 text-center border-t ${borderColor}`}>
                                    <button className="text-sm text-blue-500 hover:text-blue-600 font-medium">
                                        View all notifications
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Theme Toggle */}
                <div className="relative">
                    <button
                        onClick={onThemeToggle}
                        className={`rounded-lg p-2 transition-all ${isDarkMode ? 'bg-slate-800 text-blue-400 hover:bg-slate-700' : 'bg-gray-200 text-blue-600 hover:bg-gray-300'}`}
                        aria-label="Toggle theme"
                    >
                        {isDarkMode ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
                    </button>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className={`flex items-center gap-2 p-1.5 rounded-lg ${hoverBg} transition`}
                    >
                        {userAvatar ? (
                            <img src={userAvatar} alt={userName} className="h-8 w-8 rounded-full object-cover"/>
                        ) : (
                            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {userName.split(' ').map(n => n[0]).join('')}
                </span>
                            </div>
                        )}
                        <ChevronDown className={`h-4 w-4 ${textSecondary} hidden md:block`} />
                    </button>

                    {/* Profile Dropdown Menu */}
                    {isProfileOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsProfileOpen(false)}
                            ></div>
                            <div className={`absolute right-0 mt-2 w-64 rounded-xl border ${dropdownBg} shadow-2xl z-50 overflow-hidden`}>
                                <div className={`p-4 border-b ${borderColor}`}>
                                    <div className="flex items-center gap-3">
                                        {userAvatar ? (
                                            <img src={userAvatar} alt={userName} className="h-12 w-12 rounded-full object-cover" />
                                        ) : (
                                            <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {userName.split(' ').map(n => n[0]).join('')}
                        </span>
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <p className={`font-semibold ${textColor}`}>{userName}</p>
                                            <p className={`text-xs ${textSecondary}`}>{userEmail}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-2">
                                    <button
                                        onClick={onProfileClick}
                                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg ${hoverBg} transition`}
                                    >
                                        <User className={`h-4 w-4 ${textSecondary}`} />
                                        <span className={`text-sm ${textColor}`}>My Profile</span>
                                    </button>
                                    <button
                                        onClick={onSettingsClick}
                                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg ${hoverBg} transition`}
                                    >
                                        <Settings className={`h-4 w-4 ${textSecondary}`} />
                                        <span className={`text-sm ${textColor}`}>Settings</span>
                                    </button>
                                </div>

                                <div className={`p-2 border-t ${borderColor}`}>
                                    <button
                                        onClick={logOut}
                                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg ${hoverBg} transition text-red-500 hover:bg-red-500/10`}
                                    >
                                        <LogOut className="h-4 w-4" />
                                        <span className="text-sm font-medium">Log Out</span>
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
