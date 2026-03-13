"use client"

import { useState } from "react"
import { Menu, Share2, Printer, Download, Home, ShoppingBag, User, ChevronRight } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const kpiData = [
  { label: "Total Orders", value: "42,345", change: "+16%", icon: "📦", color: "#FFB347" },
  { label: "Total Users", value: "23,345", change: "+18%", icon: "👥", color: "#FF6B8A" },
  { label: "Visitors", value: "45,345", change: "+10%", icon: "👁", color: "#6EC3F4" },
  { label: "Total Sales", value: "$145,345", change: "+10%", icon: "💰", color: "#A8D5BA" },
]

const lineChartData = [
  { name: "Sat", revenue: 20, orders: 15 },
  { name: "Sun", revenue: 35, orders: 25 },
  { name: "Mon", revenue: 45, orders: 35 },
  { name: "Tue", revenue: 30, orders: 40 },
  { name: "Wed", revenue: 55, orders: 45 },
  { name: "Thu", revenue: 40, orders: 35 },
  { name: "Fri", revenue: 60, orders: 50 },
]

const happinessData = [
  { name: "Delightful", value: 88, color: "#6EC3F4" },
  { name: "Satisfactory", value: 8, color: "#A8D5BA" },
  { name: "Neutral", value: 4, color: "#FFD599" },
]

const recentOrders = [
  { id: "2386541", product: "Nike Air Jordan Reflex", customer: "Daniel Collins", avatar: "DC", price: "€38.25", status: "Completed" },
  { id: "2386542", product: "Boat Electric Water Bottle", customer: "Kristin Watson", avatar: "KW", price: "€28.25", status: "Pending" },
  { id: "2386543", product: "Apple AirPod Pro 2", customer: "Devon Lane", avatar: "DL", price: "€148.14", status: "Completed" },
]

export default function MobileAnalyticsDashboard() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0F0F1A] flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-[375px] h-[812px] bg-[#1A1A2E] rounded-[3rem] shadow-2xl overflow-hidden border-8 border-[#2A2A3C] relative">
        {/* Status Bar */}
        <div className="h-11 flex items-center justify-between px-6 pt-2">
          <span className="text-xs font-medium text-white/80">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 rounded-sm bg-white/60" />
            <div className="w-4 h-2 rounded-sm bg-white/60" />
            <div className="w-6 h-3 rounded-sm bg-white/60" />
          </div>
        </div>

        {/* Header */}
        <div className="px-4 py-3 flex items-center justify-between">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 rounded-xl bg-[#2A2A3C] flex items-center justify-center"
          >
            <Menu className="w-5 h-5 text-white/80" />
          </button>
          <h1 className="text-base font-semibold text-white">Business Analytics</h1>
          <Avatar className="w-9 h-9 border-2 border-[#6EC3F4]">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-[#2A2A3C] text-white text-xs">JH</AvatarFallback>
          </Avatar>
        </div>

        {/* Action Row */}
        <div className="px-4 pb-3">
          <div className="flex gap-2">
            {[
              { icon: Share2, label: "Share" },
              { icon: Printer, label: "Print" },
              { icon: Download, label: "Download" },
            ].map((action) => (
              <button
                key={action.label}
                className="flex items-center gap-1.5 bg-[#2A2A3C] px-3 py-1.5 rounded-lg"
              >
                <action.icon className="w-3.5 h-3.5 text-white/60" />
                <span className="text-xs text-white/80">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-24" style={{ height: "calc(100% - 160px)" }}>
          {/* Horizontal KPI Cards */}
          <div className="px-4 pb-4">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {kpiData.map((kpi, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-28 bg-[#2A2A3C] rounded-2xl p-3"
                >
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${kpi.color}20` }}
                  >
                    <span className="text-lg">{kpi.icon}</span>
                  </div>
                  <p className="text-[10px] text-white/50 uppercase tracking-wide">
                    {kpi.label}
                  </p>
                  <p className="text-lg font-bold text-white mt-0.5">{kpi.value}</p>
                  <p className="text-xs font-medium text-emerald-400 mt-0.5">
                    {kpi.change}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Growth Chart */}
          <div className="px-4 pb-4">
            <div className="bg-[#2A2A3C] rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white">Revenue Growth</h3>
                <button className="text-xs text-white/50 flex items-center gap-1">
                  Weekly <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              
              {/* Tooltip */}
              <div className="bg-[#1A1A2E] rounded-lg px-2 py-1 w-fit mb-2">
                <p className="text-[10px] text-white/50">Monday | 8:00pm</p>
                <p className="text-sm font-bold text-white">$3,201 <span className="text-emerald-400 text-xs">+12%</span></p>
              </div>

              <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineChartData}>
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }} 
                    />
                    <YAxis hide />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#6EC3F4" 
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="orders" 
                      stroke="#A8D5BA" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Customer Happiness */}
          <div className="px-4 pb-4">
            <div className="bg-[#2A2A3C] rounded-2xl p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Customer Happiness</h3>
              <div className="flex items-center gap-4">
                {/* Donut Chart */}
                <div className="relative w-24 h-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={happinessData}
                        cx="50%"
                        cy="50%"
                        innerRadius={28}
                        outerRadius={40}
                        dataKey="value"
                        paddingAngle={2}
                      >
                        {happinessData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-white">88%</span>
                    <span className="text-[8px] text-white/50">Delightful</span>
                  </div>
                </div>

                {/* Legend */}
                <div className="space-y-2">
                  {[
                    { label: "Delightful", value: "10,567", color: "#6EC3F4" },
                    { label: "Satisfactory", value: "8,567", color: "#A8D5BA" },
                    { label: "Neutral", value: "2,567", color: "#FFD599" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-white/70">{item.label}</span>
                      </div>
                      <span className="text-xs font-medium text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="px-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Recent Orders</h3>
              <button className="text-xs text-[#6EC3F4]">Filter</button>
            </div>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="bg-[#2A2A3C] rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-[#3A3A4C] text-white text-xs">
                        {order.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{order.product}</p>
                      <p className="text-xs text-white/50">{order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">{order.price}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                        order.status === "Completed" 
                          ? "bg-emerald-500/20 text-emerald-400" 
                          : "bg-amber-500/20 text-amber-400"
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#1A1A2E] border-t border-[#2A2A3C] px-6 py-3 pb-8">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 bg-[#6EC3F4] rounded-full flex items-center justify-center">
                <Home className="w-5 h-5 text-[#1A1A2E]" />
              </div>
              <span className="text-[10px] text-[#6EC3F4] font-medium">Dashboard</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <ShoppingBag className="w-5 h-5 text-white/40" />
              <span className="text-[10px] text-white/40">Orders</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <User className="w-5 h-5 text-white/40" />
              <span className="text-[10px] text-white/40">Profile</span>
            </button>
          </div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />

        {/* Slide-out Menu */}
        {menuOpen && (
          <div 
            className="absolute inset-0 bg-black/50 z-30"
            onClick={() => setMenuOpen(false)}
          >
            <div 
              className="absolute left-0 top-0 bottom-0 w-64 bg-[#1A1A2E] p-4 pt-16"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="space-y-1">
                {[
                  "Dashboard",
                  "Ecommerce",
                  "All Orders",
                  "All Products",
                  "Categories",
                  "Earnings",
                  "Promotions",
                  "Customers",
                  "Messages",
                ].map((item, i) => (
                  <button
                    key={item}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                      i === 0 ? "bg-[#6EC3F4]/10 text-[#6EC3F4]" : "text-white/60 hover:bg-[#2A2A3C]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
