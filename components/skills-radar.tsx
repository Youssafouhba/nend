"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const skills = [
  { name: "React", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Language" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Python", level: 80, category: "Language" },
  { name: "AWS", level: 75, category: "Cloud" },
  { name: "Docker", level: 70, category: "DevOps" },
]

export function SkillsRadar() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Skills Analysis</CardTitle>
        <CardDescription className="text-muted-foreground">Your top skills based on CV analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{skill.name}</span>
                <Badge variant="secondary" className="text-xs bg-secondary text-secondary-foreground">
                  {skill.category}
                </Badge>
              </div>
              <span className="text-sm font-bold text-chart-1">{skill.level}%</span>
            </div>
            <Progress value={skill.level} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
