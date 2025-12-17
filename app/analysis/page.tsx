"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { FileText, Brain, Target, TrendingUp, AlertCircle, CheckCircle2, Download } from "lucide-react"

const analysisData = {
  fileName: "John_Doe_CV_2024.pdf",
  analyzedDate: "2 days ago",
  overallScore: 87,
  sections: [
    { name: "Contact Information", score: 100, status: "complete" },
    { name: "Professional Summary", score: 85, status: "good" },
    { name: "Work Experience", score: 90, status: "excellent" },
    { name: "Education", score: 95, status: "excellent" },
    { name: "Skills", score: 80, status: "good" },
    { name: "Certifications", score: 70, status: "needs-improvement" },
  ],
  extractedSkills: [
    { name: "React", level: "Expert", demand: "High" },
    { name: "TypeScript", level: "Advanced", demand: "High" },
    { name: "Node.js", level: "Advanced", demand: "High" },
    { name: "Python", level: "Intermediate", demand: "Medium" },
    { name: "AWS", level: "Advanced", demand: "High" },
    { name: "Docker", level: "Intermediate", demand: "Medium" },
  ],
  recommendations: [
    "Add quantifiable achievements to work experience",
    "Include more industry-specific keywords",
    "Update certifications section with recent credentials",
    "Optimize formatting for ATS compatibility",
  ],
}

export default function AnalysisPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="CV Analysis" description="AI-powered analysis of your resume" />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mb-6">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-foreground">{analysisData.fileName}</h2>
                      <p className="text-sm text-muted-foreground">Analyzed {analysisData.analyzedDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-chart-1">{analysisData.overallScore}</div>
                    <p className="text-sm text-muted-foreground">Overall Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Brain className="h-5 w-5 text-primary" />
                    Section Analysis
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Detailed breakdown of your CV sections
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {analysisData.sections.map((section) => (
                    <div key={section.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{section.name}</span>
                          <Badge
                            variant="secondary"
                            className={
                              section.status === "excellent"
                                ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                : section.status === "good"
                                  ? "bg-chart-1/10 text-chart-1 border-chart-1/20"
                                  : "bg-destructive/10 text-destructive border-destructive/20"
                            }
                          >
                            {section.status}
                          </Badge>
                        </div>
                        <span className="text-sm font-bold text-chart-1">{section.score}%</span>
                      </div>
                      <Progress value={section.score} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Target className="h-5 w-5 text-primary" />
                    Extracted Skills
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Skills identified from your CV with market demand
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {analysisData.extractedSkills.map((skill) => (
                      <div key={skill.name} className="rounded-lg border border-border bg-secondary p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-medium text-foreground">{skill.name}</span>
                          <Badge
                            variant="secondary"
                            className={
                              skill.demand === "High"
                                ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                : "bg-chart-1/10 text-chart-1 border-chart-1/20"
                            }
                          >
                            {skill.demand} Demand
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{skill.level}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <TrendingUp className="h-5 w-5 text-chart-1" />
                    Recommendations
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    AI-powered suggestions to improve your CV
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysisData.recommendations.map((rec, i) => (
                      <li key={i} className="flex gap-3">
                        <AlertCircle className="h-5 w-5 shrink-0 text-chart-1" />
                        <span className="text-sm text-foreground">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-primary text-primary-foreground hover:bg-primary/90">
                    <Download className="mr-2 h-4 w-4" />
                    Download Report
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-border text-foreground hover:bg-secondary bg-transparent"
                  >
                    <Target className="mr-2 h-4 w-4" />
                    Find Matching Jobs
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-border text-foreground hover:bg-secondary bg-transparent"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Apply Suggestions
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">ATS Compatibility</CardTitle>
                  <CardDescription className="text-muted-foreground">Applicant Tracking System score</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 text-center">
                    <div className="text-3xl font-bold text-chart-3">92%</div>
                    <p className="text-sm text-muted-foreground">ATS Friendly</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Keyword Optimization</span>
                      <CheckCircle2 className="h-4 w-4 text-chart-3" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Format Compatibility</span>
                      <CheckCircle2 className="h-4 w-4 text-chart-3" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Section Structure</span>
                      <CheckCircle2 className="h-4 w-4 text-chart-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
