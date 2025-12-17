"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GitCompare, CheckCircle2, AlertCircle, TrendingUp, Download, Send, Sparkles, Target } from "lucide-react"

const matchingData = {
  jobTitle: "Senior Full Stack Developer",
  company: "TechCorp",
  overallMatch: 92,
  categories: [
    { name: "Technical Skills", score: 95, status: "excellent" },
    { name: "Experience Level", score: 90, status: "excellent" },
    { name: "Education", score: 85, status: "good" },
    { name: "Soft Skills", score: 88, status: "good" },
    { name: "Industry Knowledge", score: 92, status: "excellent" },
  ],
  strengths: [
    "Strong React and TypeScript experience",
    "Extensive full-stack development background",
    "Cloud infrastructure expertise (AWS)",
    "Leadership and team collaboration skills",
  ],
  improvements: [
    "Add more details about microservices architecture",
    "Highlight specific project metrics and outcomes",
    "Include certifications if available",
  ],
  adaptations: [
    { section: "Summary", change: "Emphasized full-stack expertise and leadership experience" },
    { section: "Skills", change: "Prioritized React, Node.js, and AWS technologies" },
    { section: "Experience", change: "Highlighted relevant projects with similar tech stack" },
    { section: "Keywords", change: "Added job-specific keywords for ATS optimization" },
  ],
}

export default function MatchingPage() {
  const [isAdapting, setIsAdapting] = useState(false)
  const [isAdapted, setIsAdapted] = useState(false)

  const handleAdaptCV = async () => {
    setIsAdapting(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsAdapting(false)
    setIsAdapted(true)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          title="CV Matching & Adaptation"
          description="AI-powered CV optimization for specific job opportunities"
        />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mb-6">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <GitCompare className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{matchingData.jobTitle}</h2>
                      <p className="text-muted-foreground">{matchingData.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-chart-1">{matchingData.overallMatch}%</div>
                    <p className="text-sm text-muted-foreground">Overall Match</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="analysis" className="space-y-6">
            <TabsList className="bg-card border border-border">
              <TabsTrigger
                value="analysis"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Match Analysis
              </TabsTrigger>
              <TabsTrigger
                value="adaptation"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                CV Adaptation
              </TabsTrigger>
              <TabsTrigger
                value="comparison"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Before & After
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analysis" className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Match Score Breakdown</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    How your CV matches this job opportunity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {matchingData.categories.map((category) => (
                    <div key={category.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{category.name}</span>
                          <Badge
                            variant="secondary"
                            className={
                              category.status === "excellent"
                                ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                : "bg-chart-1/10 text-chart-1 border-chart-1/20"
                            }
                          >
                            {category.status}
                          </Badge>
                        </div>
                        <span className="text-sm font-bold text-chart-1">{category.score}%</span>
                      </div>
                      <Progress value={category.score} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-foreground">
                      <CheckCircle2 className="h-5 w-5 text-chart-3" />
                      Your Strengths
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      What makes you a great fit for this role
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {matchingData.strengths.map((strength, i) => (
                        <li key={i} className="flex gap-3">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-chart-3" />
                          <span className="text-sm text-foreground">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-foreground">
                      <TrendingUp className="h-5 w-5 text-chart-1" />
                      Suggested Improvements
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Ways to strengthen your application
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {matchingData.improvements.map((improvement, i) => (
                        <li key={i} className="flex gap-3">
                          <AlertCircle className="h-5 w-5 shrink-0 text-chart-1" />
                          <span className="text-sm text-foreground">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="adaptation" className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">AI-Powered CV Adaptation</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Automatically optimize your CV for this specific job opportunity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!isAdapted ? (
                    <div className="rounded-lg border border-border bg-secondary p-6 text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">Ready to Adapt Your CV?</h3>
                      <p className="mb-6 text-sm text-muted-foreground">
                        Our AI will automatically optimize your CV to match this job's requirements, improving your
                        chances of getting noticed.
                      </p>
                      <Button
                        onClick={handleAdaptCV}
                        disabled={isAdapting}
                        size="lg"
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        {isAdapting ? (
                          <>
                            <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
                            Adapting CV...
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-5 w-5" />
                            Adapt CV with AI
                          </>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="rounded-lg border border-chart-3 bg-chart-3/10 p-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-chart-3" />
                          <div className="flex-1">
                            <p className="font-medium text-foreground">CV adapted successfully!</p>
                            <p className="text-sm text-muted-foreground">
                              Your CV has been optimized for this job opportunity
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Adaptations Made:</h4>
                        {matchingData.adaptations.map((adaptation, i) => (
                          <div key={i} className="rounded-lg border border-border bg-secondary p-4">
                            <div className="flex items-start gap-3">
                              <Target className="h-5 w-5 shrink-0 text-primary" />
                              <div>
                                <p className="font-medium text-foreground">{adaptation.section}</p>
                                <p className="text-sm text-muted-foreground">{adaptation.change}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                          <Download className="mr-2 h-4 w-4" />
                          Download Adapted CV
                        </Button>
                        <Button className="flex-1 bg-chart-3 text-white hover:bg-chart-3/90">
                          <Send className="mr-2 h-4 w-4" />
                          Send Application
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comparison" className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Original CV</CardTitle>
                    <CardDescription className="text-muted-foreground">Your current resume</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 rounded-lg border border-border bg-secondary p-4">
                      <div>
                        <h4 className="mb-2 font-semibold text-foreground">Professional Summary</h4>
                        <p className="text-sm text-muted-foreground">
                          Experienced software developer with expertise in web technologies and cloud platforms...
                        </p>
                      </div>
                      <div>
                        <h4 className="mb-2 font-semibold text-foreground">Key Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {["JavaScript", "React", "Python", "AWS", "Docker"].map((skill) => (
                            <Badge key={skill} variant="secondary" className="bg-muted text-muted-foreground">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border border-primary/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-foreground">
                      <Sparkles className="h-5 w-5 text-primary" />
                      Adapted CV
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Optimized for this job opportunity
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 rounded-lg border border-primary bg-primary/5 p-4">
                      <div>
                        <h4 className="mb-2 font-semibold text-foreground">Professional Summary</h4>
                        <p className="text-sm text-foreground">
                          Senior Full Stack Developer with 8+ years building scalable web applications using React,
                          Node.js, and AWS. Proven track record leading development teams...
                        </p>
                      </div>
                      <div>
                        <h4 className="mb-2 font-semibold text-foreground">Key Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {["React", "TypeScript", "Node.js", "AWS", "Full Stack"].map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="bg-primary/10 text-primary border-primary/20"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
