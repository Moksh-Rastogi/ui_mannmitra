"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Share2, 
  Edit3, 
  Download, 
  BookmarkPlus, 
  Play,
  TrendingUp,
  TrendingDown
} from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

// KPI Card Component
function KPICard({ 
  label, 
  sublabel,
  value, 
  change, 
  isPositive 
}: { 
  label: string
  sublabel?: string
  value: string
  change: string
  isPositive: boolean 
}) {
  return (
    <Card className="bg-card border border-border">
      <CardContent className="p-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {label}
          </p>
          {sublabel && (
            <p className="text-[10px] text-muted-foreground/70">{sublabel}</p>
          )}
        </div>
        <p className="text-2xl font-bold text-foreground mt-2">{value}</p>
        <div className={`flex items-center gap-1 mt-1 text-sm ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          <span>{change}</span>
        </div>
      </CardContent>
    </Card>
  )
}

// Sample data for charts
const areaChartData = [
  { month: 'Jan', midwest: 40000, northeast: 30000, southeast: 25000, west: 20000 },
  { month: 'Feb', midwest: 45000, northeast: 35000, southeast: 28000, west: 22000 },
  { month: 'Mar', midwest: 50000, northeast: 40000, southeast: 32000, west: 25000 },
  { month: 'Apr', midwest: 55000, northeast: 45000, southeast: 35000, west: 28000 },
  { month: 'May', midwest: 60000, northeast: 50000, southeast: 40000, west: 32000 },
  { month: 'Jun', midwest: 70000, northeast: 55000, southeast: 45000, west: 35000 },
  { month: 'Jul', midwest: 80000, northeast: 60000, southeast: 50000, west: 38000 },
  { month: 'Aug', midwest: 90000, northeast: 65000, southeast: 55000, west: 42000 },
  { month: 'Sep', midwest: 100000, northeast: 70000, southeast: 60000, west: 45000 },
  { month: 'Oct', midwest: 115000, northeast: 80000, southeast: 68000, west: 50000 },
  { month: 'Nov', midwest: 130000, northeast: 90000, southeast: 75000, west: 55000 },
  { month: 'Dec', midwest: 150000, northeast: 100000, southeast: 85000, west: 60000 },
]

const barChartData = [
  { name: 'Alex', value: 380 },
  { name: 'Sam', value: 420 },
  { name: 'Jordan', value: 350 },
  { name: 'Taylor', value: 520 },
  { name: 'Morgan', value: 480 },
  { name: 'Casey', value: 390 },
]

const pieChartData = [
  { name: 'Direct', value: 35, color: '#8B7CF6' },
  { name: 'Referral', value: 20, color: '#6EC3F4' },
  { name: 'Organic', value: 18, color: '#A8D5BA' },
  { name: 'Social', value: 12, color: '#FFD599' },
  { name: 'Email', value: 10, color: '#F6B8A2' },
  { name: 'Other', value: 5, color: '#E8E9EF' },
]

const AREA_COLORS = {
  midwest: '#8B7CF6',
  northeast: '#6EC3F4', 
  southeast: '#A8D5BA',
  west: '#FFD599'
}

export default function KPIDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="px-6 py-3">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <span className="text-primary font-medium">Personal</span>
            <span>/</span>
            <span>Wellness Dashboard</span>
          </div>
          
          {/* User Info & Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback className="bg-primary/10 text-primary">NB</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">Nick Binder</p>
                <p className="text-xs text-muted-foreground">May 2, 2027 - Refreshed 8 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                View Details
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Share2 className="h-4 w-4 mr-1" />
                Share
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Edit3 className="h-4 w-4 mr-1" />
                Edit
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <BookmarkPlus className="h-4 w-4 mr-1" />
                Subscribe
              </Button>
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white">
                <Play className="h-4 w-4 mr-1" />
                Run
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground mb-6">Wellness KPI Dashboard</h1>
        
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <KPICard 
            label="Journal Entries"
            sublabel="TOTAL THIS MONTH"
            value="847"
            change="+124%"
            isPositive={true}
          />
          <KPICard 
            label="Mood Check-ins"
            sublabel="TOTAL RESPONSES"
            value="2.0K"
            change="+123.6%"
            isPositive={true}
          />
          <KPICard 
            label="Active Users"
            sublabel="UNIQUE THIS WEEK"
            value="317"
            change="+136.6%"
            isPositive={true}
          />
          <KPICard 
            label="Completion Rate"
            sublabel="WEEKLY GOALS"
            value="47.36%"
            change="+0.6%"
            isPositive={true}
          />
          <KPICard 
            label="Avg. Session"
            sublabel="MINUTES"
            value="8:42"
            change="+12.3%"
            isPositive={true}
          />
          <KPICard 
            label="Streak Average"
            sublabel="DAYS"
            value="14.2"
            change="+21.4%"
            isPositive={true}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Stacked Area Chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Entries by Category</CardTitle>
              <div className="flex items-center gap-4 mt-2">
                {Object.entries(AREA_COLORS).map(([key, color]) => (
                  <div key={key} className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-xs text-muted-foreground capitalize">{key}</span>
                  </div>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={areaChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                      tickFormatter={(value) => `${value / 1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--card)', 
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Area type="monotone" dataKey="west" stackId="1" stroke={AREA_COLORS.west} fill={AREA_COLORS.west} fillOpacity={0.8} />
                    <Area type="monotone" dataKey="southeast" stackId="1" stroke={AREA_COLORS.southeast} fill={AREA_COLORS.southeast} fillOpacity={0.8} />
                    <Area type="monotone" dataKey="northeast" stackId="1" stroke={AREA_COLORS.northeast} fill={AREA_COLORS.northeast} fillOpacity={0.8} />
                    <Area type="monotone" dataKey="midwest" stackId="1" stroke={AREA_COLORS.midwest} fill={AREA_COLORS.midwest} fillOpacity={0.8} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Entries per User</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={true} vertical={false} />
                    <XAxis 
                      type="number"
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <YAxis 
                      type="category"
                      dataKey="name"
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                      width={60}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--card)', 
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar 
                      dataKey="value" 
                      fill="#A8D5BA"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pie Chart */}
        <Card className="max-w-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Channel Mix (All Time)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={true}
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
