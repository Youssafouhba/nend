"us```tsx file=\"app/jobs/page.tsx"
"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, Briefcase, DollarSign, Clock, Building2, ExternalLink, Heart } from "lucide-react"

const jobs = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "TechCorp",
    location: "Remote",
    type: "Full-time",
    salary: "$120k - $180k",
    posted: "2 days ago",
    match: 92,
    description: "We're looking for an experienced full stack developer to join our growing team...",
    skills: ["React", "Node.js", "TypeScript", "AWS"],
  },
  {
    id: 2,
    title: "Lead Software Engineer",
    company: "InnovateLab",
    location: "New York, NY",
    type: "Full-time",
    salary: "$150k - $200k",
    posted: "1 week ago",
    match: 88,
    description: "Join our team as a technical leader driving innovation in AI and machine learning...",
    skills: ["Python", "React", "Docker", "Kubernetes"],
  },
  {
    id: 3,
    title: "Principal Engineer",
    company: "CloudSystems",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$180k - $250k",
    posted: "3 days ago",
    match: 85,
    description: "We need a principal engineer to architect and build scalable cloud solutions...",
    skills: ["AWS", "Microservices", "Go", "Python"],
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "DesignHub",
    location: "Remote",
    type: "Contract",
    salary: "$80k - $120k",
    posted: "5 days ago",
    match: 78,
    description: "Create beautiful, responsive user interfaces for our design platform...",
    skills: ["React", "TypeScript", "CSS", "Figma"],
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "ScaleOps",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$130k - $170k",
    posted: "1 week ago",
    match: 75,
    description: "Help us build and maintain robust CI/CD pipelines and infrastructure...",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
  },
]

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [savedJobs, setSavedJobs] = useState<number[]>([])

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs((prev) => (prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]))
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="Job Search" description="Find opportunities that match your skills and experience" />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search jobs by title, company, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px] bg-card border-border text-foreground">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="fulltime">Full-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="parttime">Part-time</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="match">
                <SelectTrigger className="w-[150px] bg-card border-border text-foreground">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="match">Best Match</SelectItem>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="salary">Highest Salary</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {jobs.map((job) => (
                <Card key={job.id} className="bg-card border-border hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg text-foreground">{job.title}</CardTitle>
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                            {job.match}% Match
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Building2 className="h-4 w-4" />
                            {job.company}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {job.type}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {job.salary}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {job.posted}
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleSaveJob(job.id)}
                        className={savedJobs.includes(job.id) ? "text-chart-1" : "text-muted-foreground"}
                      >
                        <Heart className={`h-5 w-5 ${savedJobs.includes(job.id) ? "fill-current" : ""}`} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="bg-secondary text-secondary-foreground">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                        Apply Now
                      </Button>
                      <Button
                        variant="outline"
                        className="border-border text-foreground hover:bg-secondary bg-transparent"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Search Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Location</label>
                    <Input
                      placeholder="City, state, or remote"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Salary Range</label>
                    <Select defaultValue="any">
                      <SelectTrigger className="bg-secondary border-border text-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="50-100">$50k - $100k</SelectItem>
                        <SelectItem value="100-150">$100k - $150k</SelectItem>
                        <SelectItem value="150-200">$150k - $200k</SelectItem>
                        <SelectItem value="200+">$200k+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Experience Level</label>
                    <Select defaultValue="any">
                      <SelectTrigger className="bg-secondary border-border text-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="entry">Entry Level</SelectItem>
                        <SelectItem value="mid">Mid Level</SelectItem>
                        <SelectItem value="senior">Senior</SelectItem>
                        <SelectItem value="lead">Lead/Principal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Apply Filters
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Saved Jobs</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {savedJobs.length} job{savedJobs.length !== 1 ? "s" : ""} saved
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {savedJobs.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No saved jobs yet. Click the heart icon to save jobs.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {jobs
                        .filter((job) => savedJobs.includes(job.id))
                        .map((job) => (
                          <div key={job.id} className="rounded-lg border border-border bg-secondary p-3">
                            <p className="text-sm font-medium text-foreground">{job.title}</p>
                            <p className="text-xs text-muted-foreground">{job.company}</p>
                          </div>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Job Alerts</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Get notified about new matching jobs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Setup Alerts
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
