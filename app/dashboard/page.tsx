'use client';

import {Sidebar} from "@/components/sidebar"
import {Header} from "@/components/header"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Activity, ArrowUpRight, CheckCircle2, FileText, Target, TrendingUp} from "lucide-react"
import {AnalyticsChart} from "@/components/analytics-chart"
import {SkillsRadar} from "@/components/skills-radar"
import React, {useState} from "react";

export default function DashboardPage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentPath, setCurrentPath] = useState("/dashboard");
    return (
        <div className="flex h-screen bg-background">
          <Sidebar  isDarkMode={isDarkMode} currentPath={currentPath} />

          <div className="flex flex-1 flex-col overflow-hidden">
            <Header  isDarkMode={isDarkMode}
                     notificationCount={3}
                     onThemeToggle={() => setIsDarkMode(!isDarkMode)}
                     title="Dashboard" description="Welcome back! Here's your CV optimization overview" />

            <main className="flex-1 overflow-y-auto p-8">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-card border-border">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total CVs</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">12</div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-chart-3" />
                      <span className="text-chart-3">+2</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Jobs Matched</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">48</div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-chart-3" />
                      <span className="text-chart-3">+12</span> this week
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Applications Sent</CardTitle>
                    <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">23</div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-chart-3" />
                      <span className="text-chart-3">+5</span> this week
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Avg Match Score</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">87%</div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-chart-3" />
                      <span className="text-chart-3">+3%</span> improvement
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <AnalyticsChart />
                </div>
                <SkillsRadar />
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Recent Activity</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Your latest CV optimizations and job matches
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { action: "CV adapted for Senior Developer role", time: "2 hours ago", status: "success" },
                        { action: "New job match found at TechCorp", time: "5 hours ago", status: "info" },
                        { action: "CV analysis completed", time: "1 day ago", status: "success" },
                        { action: "Application sent to StartupXYZ", time: "2 days ago", status: "success" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <div
                            className={`h-2 w-2 rounded-full ${item.status === "success" ? "bg-chart-3" : "bg-chart-1"}`}
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{item.action}</p>
                            <p className="text-xs text-muted-foreground">{item.time}</p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Quick Actions</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Get started with your CV optimization
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start bg-primary text-primary-foreground hover:bg-primary/90">
                      <FileText className="mr-2 h-4 w-4" />
                      Upload New CV
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-border text-foreground hover:bg-secondary bg-transparent"
                    >
                      <Target className="mr-2 h-4 w-4" />
                      Search Jobs
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-border text-foreground hover:bg-secondary bg-transparent"
                    >
                      <Activity className="mr-2 h-4 w-4" />
                      View Analytics
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6 bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Top Job Matches</CardTitle>
                  <CardDescription className="text-muted-foreground">Jobs that best match your CV profile</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: "Senior Full Stack Developer", company: "TechCorp", match: 92, location: "Remote" },
                      { title: "Lead Software Engineer", company: "InnovateLab", match: 88, location: "New York" },
                      { title: "Principal Engineer", company: "CloudSystems", match: 85, location: "San Francisco" },
                    ].map((job, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded-lg border border-border bg-secondary p-4"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{job.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {job.company} • {job.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-lg font-bold text-chart-1">{job.match}%</div>
                            <div className="text-xs text-muted-foreground">Match</div>
                          </div>
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </main>
          </div>
        </div>
    )
}
