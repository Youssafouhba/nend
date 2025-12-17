
"use client"

import React, { useState } from 'react';
import { LayoutDashboard, Upload, FileSearch, Briefcase, GitCompare, History, Settings, Sparkles, Menu, X } from "lucide-react"
import {usePathname} from "next/navigation";
import Link from "next/link"
interface SidebarProps {
  isDarkMode?: boolean
  currentPath?: string
}

export const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Upload CV", href: "/upload", icon: Upload },
  { name: "CV Analysis", href: "/analysis", icon: FileSearch },
  { name: "Job Search", href: "/jobs", icon: Briefcase },
  { name: "CV Matching", href: "/matching", icon: GitCompare },
  { name: "History", href: "/history", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function Sidebar({ isDarkMode = true, currentPath = "/dashboard" }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const bgColor = isDarkMode ? 'bg-slate-900' : 'bg-white';
  const borderColor = isDarkMode ? 'border-slate-800' : 'border-gray-200';
  const textColor = isDarkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = isDarkMode ? 'text-slate-400' : 'text-gray-600';
  const hoverBg = isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100';
  const activeBg = isDarkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-blue-500 to-purple-600';
  const pathname = usePathname();
  return (
      <>
        {/* Mobile Toggle Button */}
        <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-gray-200 text-gray-900'}`}
        >
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Overlay */}
        {isMobileOpen && (
            <div
                className="fixed inset-0 bg-black/50 z-40 md:hidden"
                onClick={() => setIsMobileOpen(false)}
            />
        )}

        {/* Sidebar */}
        <div
            className={`
          fixed md:sticky top-0 left-0 h-screen border-r ${borderColor} ${bgColor}
          transition-all duration-300 ease-in-out z-40
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        >
          {/* Logo Section - Same background as header */}
          <div className={`flex h-18 items-center ${isCollapsed ? 'justify-center' : 'gap-2'} border-b ${borderColor} px-4 ${bgColor}`}>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex-shrink-0">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            {!isCollapsed && (
                <div className="flex flex-col">
                  <span className="text-sm font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Smart CV</span>
                  <span className={`text-xs ${textSecondary}`}>Orchestrator</span>
                </div>
            )}
          </div>

          {/* Toggle Button - Desktop only */}
          <div className="hidden md:flex justify-end p-2 border-b border-border/50">
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`p-2 rounded-lg ${hoverBg} transition`}
                title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <Menu className={`h-4 w-4 ${textSecondary}`} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                  <Link
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        setIsCollapsed(isCollapsed);
                        setIsMobileOpen(false);
                      }}
                      className={`
                  flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} rounded-lg px-3 py-2.5 text-sm font-medium transition-all
                  ${isActive
                          ? `${activeBg} text-white shadow-lg`
                          : `${textSecondary} ${hoverBg}`
                      }
                `}
                      title={isCollapsed ? item.name : undefined}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {!isCollapsed && <span>{item.name}</span>}
                  </Link>
              );
            })}
          </nav>
        </div>
      </>
  );
}