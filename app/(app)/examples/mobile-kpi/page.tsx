"use client"

import { useState } from "react"
import { ArrowLeft, MoreVertical, Home, BarChart3, Settings, ChevronRight } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const kpiData = [
  { label: "Revenue", value: "$12.8M", change: "+124%", positive: true },
  { label: "Units Sold", value: "2.0M", change: "+123.6%", positive: true },
  { label: "Customers", value: "317", change: "+136.6%", positive: true },
  { label: "Non-std Sales", value: "47.36%", change: "+0.6%", positive: true },
  { label: "Traffic", value: "601", change: "+12.3%", positive: true },
  { label: "Ad ROI", value: "$1.10", change: "+21.4%", positive: true },
]

const areaChartData = [
  { name: "Jan", midwest: 40, northeast: 24, southwest: 20, west: 10 },
  { name: "Feb", midwest: 30, northeast: 28, southwest: 25, west: 15 },
  { name: "Mar", midwest: 45, northeast: 32, southwest: 30, west: 20 },
  { name: "Apr", midwest: 50, northeast: 35, southwest: 28, west: 25 },
  { name: "May", midwest: 55, northeast: 40, southwest: 35, west: 30 },
  { name: "Jun", midwest: 60, northeast: 45, southwest: 40, west: 35 },
]

const barChartData = [
  { name: "Alex", value: 380 },
  { name: "Sam", value: 520 },
  { name: "Chris", value: 450 },
  { name: "Jordan", value: 320 },
  { name: "Taylor", value: 280 },
]

const pieData = [
  { name: "Direct", value: 35, color: "#8B7CF6" },
  { name: "Organic", value: 25, color: "#6EC3F4" },
  { name: "Referral", value: 20, color: "#F6B8A2" },
  { name: "Social", value: 12, color: "#A8D5BA" },
  { name: "Email", value: 8, color: "#FFD599" },
]

const tabs = ["Region", "Sales Rep", "Channel"]

export default function MobileKPIDashboard() {
  const [activeTab, setActiveTab] = useState("Region")

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-[375px] h-[812px] bg-card rounded-[3rem] shadow-2xl overflow-hidden border-8 border-foreground/10 relative">
        {/* Status Bar */}
        <div className="h-11 bg-card flex items-center justify-between px-6 pt-2">
          <span className="text-xs font-medium">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 rounded-sm bg-foreground/60" />
            <div className="w-4 h-2 rounded-sm bg-foreground/60" />
            <div className="w-6 h-3 rounded-sm bg-foreground/60" />
          </div>
        </div>

        {/* Header */}
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">KPI Dashboard</h1>
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* User Pill */}
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 bg-muted rounded-full px-3 py-2 w-fit">
            <Avatar className="w-6 h-6">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback className="text-xs">NB</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">Nick Binder</span>
            <span className="text-xs text-muted-foreground">8 min ago</span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-20" style={{ height: "calc(100% - 180px)" }}>
          {/* Horizontal KPI Cards */}
          <div className="px-4 pb-4">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {kpiData.map((kpi, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-28 bg-muted/50 rounded-2xl p-3 border border-border"
                >
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide truncate">
                    {kpi.label}
                  </p>
                  <p className="text-lg font-bold mt-1">{kpi.value}</p>
                  <p className={`text-xs font-medium mt-1 ${kpi.positive ? "text-emerald-500" : "text-red-500"}`}>
                    {kpi.change}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Segmented Control */}
          <div className="px-4 pb-4">
            <div className="flex bg-muted rounded-xl p-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                    activeTab === tab
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Area */}
          <div className="px-4 pb-4">
            {activeTab === "Region" && (
              <div className="bg-card rounded-2xl p-4 border border-border">
                <h3 className="text-sm font-semibold mb-3">Units by Region</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={areaChartData}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                      <YAxis hide />
                      <Area type="monotone" dataKey="west" stackId="1" fill="#FFD599" stroke="#FFD599" />
                      <Area type="monotone" dataKey="southwest" stackId="1" fill="#F6B8A2" stroke="#F6B8A2" />
                      <Area type="monotone" dataKey="northeast" stackId="1" fill="#6EC3F4" stroke="#6EC3F4" />
                      <Area type="monotone" dataKey="midwest" stackId="1" fill="#8B7CF6" stroke="#8B7CF6" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                {/* Legend */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    { label: "Midwest", color: "#8B7CF6" },
                    { label: "Northeast", color: "#6EC3F4" },
                    { label: "Southwest", color: "#F6B8A2" },
                    { label: "West", color: "#FFD599" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[10px] text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Sales Rep" && (
              <div className="bg-card rounded-2xl p-4 border border-border">
                <h3 className="text-sm font-semibold mb-3">Sales per Rep</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barChartData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} width={50} />
                      <Bar dataKey="value" fill="#8B7CF6" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {activeTab === "Channel" && (
              <div className="bg-card rounded-2xl p-4 border border-border">
                <h3 className="text-sm font-semibold mb-3">Channel Mix</h3>
                <div className="h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        dataKey="value"
                        paddingAngle={2}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  {pieData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[10px] text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="px-4">
            <div className="flex items-center justify-between py-3 border-t border-border">
              <span className="text-sm text-muted-foreground">View detailed report</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 pb-8">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center gap-1">
              <Home className="w-5 h-5 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center -mt-4">
                <BarChart3 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-[10px] text-primary font-medium">Reports</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Settings</span>
            </button>
          </div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/20 rounded-full" />
      </div>
    </div>
  )
}
