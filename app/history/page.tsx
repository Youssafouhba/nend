"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, Eye, Trash2, Search, Calendar } from "lucide-react"

const historyData = [
  {
    id: 1,
    cvName: "John_Doe_CV_2024.pdf",
    jobTitle: "Senior Full Stack Developer",
    company: "TechCorp",
    matchScore: 92,
    status: "sent",
    date: "2024-01-15",
    adaptations: 4,
  },
  {
    id: 2,
    cvName: "Resume_Senior_Dev.pdf",
    jobTitle: "Lead Software Engineer",
    company: "InnovateLab",
    matchScore: 88,
    status: "adapted",
    date: "2024-01-10",
    adaptations: 3,
  },
  {
    id: 3,
    cvName: "CV_Updated.docx",
    jobTitle: "Principal Engineer",
    company: "CloudSystems",
    matchScore: 85,
    status: "sent",
    date: "2024-01-08",
    adaptations: 5,
  },
  {
    id: 4,
    cvName: "John_Doe_CV_2024.pdf",
    jobTitle: "Frontend Developer",
    company: "DesignHub",
    matchScore: 78,
    status: "viewed",
    date: "2024-01-05",
    adaptations: 2,
  },
  {
    id: 5,
    cvName: "Resume_Senior_Dev.pdf",
    jobTitle: "DevOps Engineer",
    company: "ScaleOps",
    matchScore: 75,
    status: "adapted",
    date: "2024-01-03",
    adaptations: 3,
  },
]

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent":
        return "bg-chart-3/10 text-chart-3 border-chart-3/20"
      case "adapted":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      case "viewed":
        return "bg-chart-2/10 text-chart-2 border-chart-2/20"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="History" description="View your CV adaptations and application history" />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by job title or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[150px] bg-card border-border text-foreground">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="adapted">Adapted</SelectItem>
                  <SelectItem value="viewed">Viewed</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="border-border text-foreground hover:bg-secondary bg-transparent">
                <Calendar className="mr-2 h-4 w-4" />
                Date Range
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {historyData.map((item) => (
                <Card key={item.id} className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{item.jobTitle}</h3>
                          <Badge variant="secondary" className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{item.company}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            {item.cvName}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-chart-1">{item.matchScore}%</div>
                        <p className="text-xs text-muted-foreground">Match</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="text-sm text-muted-foreground">
                        {item.adaptations} adaptation{item.adaptations !== 1 ? "s" : ""} made
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-foreground hover:bg-secondary bg-transparent"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-foreground hover:bg-secondary bg-transparent"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-destructive hover:bg-destructive/10 bg-transparent"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Statistics</CardTitle>
                  <CardDescription className="text-muted-foreground">Your activity summary</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Applications</span>
                    <span className="text-lg font-bold text-foreground">23</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">CVs Adapted</span>
                    <span className="text-lg font-bold text-foreground">17</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg Match Score</span>
                    <span className="text-lg font-bold text-chart-1">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">This Month</span>
                    <span className="text-lg font-bold text-chart-3">+5</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Export Data</CardTitle>
                  <CardDescription className="text-muted-foreground">Download your history</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-primary text-primary-foreground hover:bg-primary/90">
                    <Download className="mr-2 h-4 w-4" />
                    Export as PDF
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-border text-foreground hover:bg-secondary bg-transparent"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Export as CSV
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
