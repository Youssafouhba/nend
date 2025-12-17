"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Bell, Shield, Zap, Save } from "lucide-react"

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [jobAlerts, setJobAlerts] = useState(true)
  const [autoAdapt, setAutoAdapt] = useState(false)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="Settings" description="Manage your account and preferences" />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mx-auto max-w-4xl">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="bg-card border border-border">
                <TabsTrigger
                  value="profile"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </TabsTrigger>
                <TabsTrigger
                  value="notifications"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger
                  value="automation"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Zap className="mr-2 h-4 w-4" />
                  Automation
                </TabsTrigger>
                <TabsTrigger
                  value="security"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Security
                </TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Personal Information</CardTitle>
                    <CardDescription className="text-muted-foreground">Update your personal details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-foreground">
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          defaultValue="John"
                          className="bg-secondary border-border text-foreground"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-foreground">
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          defaultValue="Doe"
                          className="bg-secondary border-border text-foreground"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue="john@example.com"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground">
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-foreground">
                        Location
                      </Label>
                      <Input
                        id="location"
                        defaultValue="San Francisco, CA"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Professional Details</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Information used for job matching
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="text-foreground">
                        Current Title
                      </Label>
                      <Input
                        id="title"
                        defaultValue="Senior Full Stack Developer"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="experience" className="text-foreground">
                        Years of Experience
                      </Label>
                      <Input
                        id="experience"
                        type="number"
                        defaultValue="8"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salary" className="text-foreground">
                        Expected Salary Range
                      </Label>
                      <Input
                        id="salary"
                        defaultValue="$120k - $180k"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Email Notifications</CardTitle>
                    <CardDescription className="text-muted-foreground">Manage your email preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="email-notif" className="text-foreground">
                          Email Notifications
                        </Label>
                        <p className="text-sm text-muted-foreground">Receive email updates about your applications</p>
                      </div>
                      <Switch id="email-notif" checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="job-alerts" className="text-foreground">
                          Job Alerts
                        </Label>
                        <p className="text-sm text-muted-foreground">Get notified about new matching jobs</p>
                      </div>
                      <Switch id="job-alerts" checked={jobAlerts} onCheckedChange={setJobAlerts} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="weekly-summary" className="text-foreground">
                          Weekly Summary
                        </Label>
                        <p className="text-sm text-muted-foreground">Receive a weekly summary of your activity</p>
                      </div>
                      <Switch id="weekly-summary" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="marketing" className="text-foreground">
                          Marketing Emails
                        </Label>
                        <p className="text-sm text-muted-foreground">Receive tips and product updates</p>
                      </div>
                      <Switch id="marketing" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="automation" className="space-y-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">AI Automation</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Configure automatic CV adaptation and job matching
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="auto-adapt" className="text-foreground">
                          Auto-Adapt CV
                        </Label>
                        <p className="text-sm text-muted-foreground">Automatically adapt your CV for new job matches</p>
                      </div>
                      <Switch id="auto-adapt" checked={autoAdapt} onCheckedChange={setAutoAdapt} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="auto-search" className="text-foreground">
                          Auto Job Search
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Automatically search for new opportunities daily
                        </p>
                      </div>
                      <Switch id="auto-search" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="auto-apply" className="text-foreground">
                          Auto Apply
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Automatically apply to jobs above 90% match score
                        </p>
                      </div>
                      <Switch id="auto-apply" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Workflow Settings</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Configure n8n workflow automation
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="webhook" className="text-foreground">
                        Webhook URL
                      </Label>
                      <Input
                        id="webhook"
                        placeholder="https://your-n8n-instance.com/webhook"
                        className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <Save className="mr-2 h-4 w-4" />
                      Save Workflow Settings
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Change Password</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Update your password to keep your account secure
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password" className="text-foreground">
                        Current Password
                      </Label>
                      <Input
                        id="current-password"
                        type="password"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-password" className="text-foreground">
                        New Password
                      </Label>
                      <Input id="new-password" type="password" className="bg-secondary border-border text-foreground" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password" className="text-foreground">
                        Confirm New Password
                      </Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Update Password</Button>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Two-Factor Authentication</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Add an extra layer of security to your account
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-foreground">Enable 2FA</Label>
                        <p className="text-sm text-muted-foreground">
                          Protect your account with two-factor authentication
                        </p>
                      </div>
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Enable</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border border-destructive/50">
                  <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Irreversible actions for your account
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-foreground">Delete Account</Label>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                      </div>
                      <Button variant="destructive">Delete Account</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
