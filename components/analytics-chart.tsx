"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "Jan", applications: 4, matches: 12, views: 45 },
  { month: "Feb", applications: 6, matches: 18, views: 52 },
  { month: "Mar", applications: 8, matches: 24, views: 61 },
  { month: "Apr", applications: 5, matches: 15, views: 48 },
  { month: "May", applications: 12, matches: 32, views: 78 },
  { month: "Jun", applications: 9, matches: 28, views: 65 },
]

const chartConfig = {
  applications: {
    label: "Applications",
    color: "hsl(var(--chart-1))",
  },
  matches: {
    label: "Matches",
    color: "hsl(var(--chart-2))",
  },
  views: {
    label: "Profile Views",
    color: "hsl(var(--chart-3))",
  },
}

export function AnalyticsChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Activity Overview</CardTitle>
        <CardDescription className="text-muted-foreground">
          Your job search activity over the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="fillApplications" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fillMatches" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-chart-2)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="matches"
                stroke="var(--color-chart-2)"
                fillOpacity={1}
                fill="url(#fillMatches)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="applications"
                stroke="var(--color-chart-1)"
                fillOpacity={1}
                fill="url(#fillApplications)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
