'use client';

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  FileText,
  Target,
  CheckCircle2,
  ArrowUpRight,
  Activity,
  Sparkles,
  X,
  Menu,
  Zap,
  ArrowRight, CheckCircle, Star, Sun, Moon
} from "lucide-react"
import { AnalyticsChart } from "@/components/analytics-chart"
import { SkillsRadar } from "@/components/skills-radar"
import React, {useState,useEffect} from "react";
import LandingPage from "@/app/LandingPage";

export default function DashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Check for saved theme preference or default to dark mode
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setDarkMode(savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  const theme = darkMode ? {
    bg: 'bg-slate-950',
    bgSecondary: 'bg-slate-900',
    bgTertiary: 'bg-slate-800',
    text: 'text-white',
    textSecondary: 'text-slate-400',
    textTertiary: 'text-slate-300',
    border: 'border-white/10',
    navBg: 'bg-slate-950/70',
    cardBg: 'bg-slate-900/90',
    cardBorder: 'border-white/10',
    bubbleColor1: 'bg-blue-500/30',
    bubbleColor2: 'bg-purple-500/20',
    bubbleColor3: 'bg-cyan-500/20',
  } : {
    bg: 'bg-white',
    bgSecondary: 'bg-gray-50',
    bgTertiary: 'bg-gray-100',
    text: 'text-gray-900',
    textSecondary: 'text-gray-600',
    textTertiary: 'text-gray-700',
    border: 'border-gray-200',
    navBg: 'bg-white/70',
    cardBg: 'bg-white',
    cardBorder: 'border-gray-200',
    bubbleColor1: 'bg-blue-500/10',
    bubbleColor2: 'bg-purple-500/10',
    bubbleColor3: 'bg-cyan-500/10',
  };

  return (
      <main>
        <LandingPage/>
      </main>
  )
}
