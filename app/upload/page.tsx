"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function UploadPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && (file.type === "application/pdf" || file.name.endsWith(".docx"))) {
      setUploadedFile(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const handleUpload = async () => {
    if (!uploadedFile) return
    setIsUploading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsUploading(false)
    setUploadSuccess(true)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="Upload CV" description="Upload your resume for AI-powered analysis and optimization" />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mx-auto max-w-4xl space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Upload Your CV</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Supported formats: PDF, DOCX (Max size: 10MB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={cn(
                    "relative flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors",
                    isDragging
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary hover:border-primary/50 hover:bg-secondary/80",
                  )}
                >
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileSelect}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />

                  {!uploadedFile ? (
                    <div className="flex flex-col items-center gap-4 text-center">
                      <div className="rounded-full bg-primary/10 p-4">
                        <Upload className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <p className="text-lg font-medium text-foreground">Drop your CV here or click to browse</p>
                        <p className="text-sm text-muted-foreground">PDF or DOCX up to 10MB</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-4">
                      <div className="rounded-full bg-chart-3/10 p-4">
                        <FileText className="h-8 w-8 text-chart-3" />
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-medium text-foreground">{uploadedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          setUploadedFile(null)
                          setUploadSuccess(false)
                        }}
                        className="border-border text-foreground hover:bg-secondary bg-transparent"
                      >
                        Remove
                      </Button>
                    </div>
                  )}
                </div>

                {uploadedFile && !uploadSuccess && (
                  <div className="mt-6 flex justify-end">
                    <Button
                      onClick={handleUpload}
                      disabled={isUploading}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          Upload and Analyze
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {uploadSuccess && (
                  <div className="mt-6 rounded-lg border border-chart-3 bg-chart-3/10 p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-chart-3" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">CV uploaded successfully!</p>
                        <p className="text-sm text-muted-foreground">Your CV is being analyzed by our AI system</p>
                      </div>
                      <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        View Analysis
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">What happens next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-foreground">AI Analysis</p>
                      <p className="text-sm text-muted-foreground">
                        Our AI extracts skills, experience, and qualifications
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Job Matching</p>
                      <p className="text-sm text-muted-foreground">
                        We find relevant job opportunities that match your profile
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-foreground">CV Optimization</p>
                      <p className="text-sm text-muted-foreground">
                        Your CV is automatically adapted for each job opportunity
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Tips for best results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-chart-3" />
                    <p className="text-sm text-muted-foreground">Use a well-formatted PDF or DOCX file</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-chart-3" />
                    <p className="text-sm text-muted-foreground">Include all relevant work experience and skills</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-chart-3" />
                    <p className="text-sm text-muted-foreground">Ensure contact information is up to date</p>
                  </div>
                  <div className="flex gap-3">
                    <AlertCircle className="h-5 w-5 shrink-0 text-chart-1" />
                    <p className="text-sm text-muted-foreground">Avoid using images or complex formatting</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Recent Uploads</CardTitle>
                <CardDescription className="text-muted-foreground">Your previously uploaded CVs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "John_Doe_CV_2024.pdf", date: "2 days ago", status: "analyzed" },
                    { name: "Resume_Senior_Dev.pdf", date: "1 week ago", status: "analyzed" },
                    { name: "CV_Updated.docx", date: "2 weeks ago", status: "analyzed" },
                  ].map((file, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg border border-border bg-secondary p-4"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">{file.name}</p>
                          <p className="text-sm text-muted-foreground">{file.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-chart-3">Analyzed</span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-foreground hover:bg-secondary bg-transparent"
                        >
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
