"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Search, 
  LayoutDashboard, 
  ShoppingCart, 
  ClipboardList, 
  Package, 
  FolderTree,
  DollarSign,
  Megaphone,
  Users,
  MessageSquare,
  RotateCcw,
  Calendar,
  Star,
  Bug,
  HelpCircle,
  BarChart3,
  Settings,
  LogOut,
  Share2,
  Printer,
  Download,
  Bell,
  ChevronDown,
  MoreVertical,
  TrendingUp
} from "lucide-react"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"

// Sidebar Nav Item
function NavItem({ 
  icon: Icon, 
  label, 
  isActive = false,
  badge,
  onClick 
}: { 
  icon: React.ElementType
  label: string
  isActive?: boolean
  badge?: number
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
        ${isActive 
          ? 'bg-primary/10 text-primary font-medium' 
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }
      `}
    >
      <Icon className="w-4 h-4" />
      <span className="flex-1 text-left">{label}</span>
      {badge && (
        <span className="px-1.5 py-0.5 text-xs bg-destructive text-destructive-foreground rounded-full">
          {badge}
        </span>
      )}
    </button>
  )
}

// KPI Card with Icon
function KPICardWithIcon({ 
  icon: Icon, 
  iconBg,
  label, 
  sublabel,
  value, 
  change, 
  isPositive 
}: { 
  icon: React.ElementType
  iconBg: string
  label: string
  sublabel?: string
  value: string
  change: string
  isPositive: boolean 
}) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{label}</p>
            {sublabel && (
              <p className="text-[10px] text-muted-foreground/70">{sublabel}</p>
            )}
            <p className="text-xl font-bold text-foreground mt-1">{value}</p>
            <div className={`flex items-center gap-1 text-xs ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
              <TrendingUp className="h-3 w-3" />
              <span>{change}</span>
              <span className="text-muted-foreground">this week</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Sample data
const revenueData = [
  { day: 'Sat', revenue: 2800, orders: 2200 },
  { day: 'Sun', revenue: 3200, orders: 2400 },
  { day: 'Mon', revenue: 4500, orders: 3800 },
  { day: 'Tue', revenue: 3800, orders: 3200 },
  { day: 'Wed', revenue: 4200, orders: 3600 },
  { day: 'Thu', revenue: 3600, orders: 3000 },
  { day: 'Fri', revenue: 3201, orders: 2800 },
]

const satisfactionData = [
  { name: 'Delightful', value: 88, color: '#8B7CF6' },
  { name: 'Satisfactory', value: 8, color: '#6EC3F4' },
  { name: 'Neutral', value: 4, color: '#FFD599' },
]

const ordersData = [
  { 
    id: '2386541', 
    product: 'Wellness Journal Pro',
    qty: 01,
    color: 'Lavender',
    customer: { name: 'Daniel Collins', email: 'daniel@email.com', avatar: '' },
    price: '$38.25',
    payment: 'Credit card',
    status: 'Delivered'
  },
  { 
    id: '2386541', 
    product: 'Meditation Timer',
    qty: 01,
    color: 'White',
    customer: { name: 'Kristin Watson', email: 'kristin@email.com', avatar: '' },
    price: '$28.35',
    payment: 'Credit card',
    status: 'Processing'
  },
  { 
    id: '1346542', 
    product: 'Mindfulness Cards Set',
    qty: 02,
    color: 'Multi',
    customer: { name: 'Devon Lane', email: 'devon@email.com', avatar: '' },
    price: '$18.15',
    payment: 'Credit card',
    status: 'Shipped'
  },
]

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: ShoppingCart, label: 'Ecommerce', hasSubmenu: true },
  { icon: ClipboardList, label: 'All Order', badge: 3 },
  { icon: Package, label: 'All Product' },
  { icon: FolderTree, label: 'Categories' },
  { icon: DollarSign, label: 'Earning' },
  { icon: Megaphone, label: 'Promotion' },
  { icon: Users, label: 'Customer' },
  { icon: MessageSquare, label: 'Message Center' },
  { icon: RotateCcw, label: 'Return Request', badge: 2 },
  { icon: Calendar, label: 'Calendar' },
  { icon: Star, label: 'Product Review' },
  { icon: Bug, label: 'Bug Report' },
]

const accountItems = [
  { icon: HelpCircle, label: 'Help & Support' },
  { icon: BarChart3, label: 'Analytics', isActive: true },
  { icon: Settings, label: 'Settings' },
  { icon: LogOut, label: 'Logout' },
]

export default function EcommerceDashboardPage() {
  const [activeNav, setActiveNav] = useState('Analytics')
  
  return (
    <div className="min-h-screen bg-[#1E1E2E] flex">
      {/* Sidebar */}
      <aside className="w-56 bg-[#252536] border-r border-[#3A3A4C] flex flex-col">
        {/* Logo */}
        <div className="p-4 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold">D</span>
          </div>
          <span className="font-bold text-white">Dokani</span>
          <Button variant="ghost" size="icon" className="ml-auto h-6 w-6 text-muted-foreground">
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Main Nav */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              badge={item.badge}
              isActive={activeNav === item.label}
              onClick={() => setActiveNav(item.label)}
            />
          ))}
          
          {/* Divider */}
          <div className="py-4">
            <div className="h-px bg-[#3A3A4C]" />
            <p className="text-xs text-muted-foreground mt-4 mb-2 px-3">Account</p>
          </div>
          
          {accountItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              isActive={item.isActive}
              onClick={() => setActiveNav(item.label)}
            />
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-14 bg-[#252536] border-b border-[#3A3A4C] flex items-center justify-between px-6">
          {/* Search */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search data" 
              className="bg-[#1E1E2E] border-[#3A3A4C] text-white placeholder:text-muted-foreground pl-10"
            />
          </div>
          
          {/* Right side */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              23 Mar, 23
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Bell className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback className="bg-primary/10 text-primary text-xs">JH</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Joy Hargadson</p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-bold text-white">Business Analytics</h1>
              <p className="text-sm text-muted-foreground">Full overview of your business based on data</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="bg-transparent border-[#3A3A4C] text-white hover:bg-[#3A3A4C]">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="bg-transparent border-[#3A3A4C] text-white hover:bg-[#3A3A4C]">
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <KPICardWithIcon
              icon={Package}
              iconBg="bg-amber-500"
              label="Total Order"
              value="42,345"
              change="+16%"
              isPositive={true}
            />
            <KPICardWithIcon
              icon={Users}
              iconBg="bg-rose-500"
              label="Total User"
              value="23,345"
              change="+18%"
              isPositive={true}
            />
            <KPICardWithIcon
              icon={() => <span className="text-lg">👁</span>}
              iconBg="bg-teal-500"
              label="Total Visitors"
              value="45,345"
              change="+10%"
              isPositive={true}
            />
            <KPICardWithIcon
              icon={DollarSign}
              iconBg="bg-emerald-500"
              label="Total Sales"
              value="$1,45,345"
              change="+10%"
              isPositive={true}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Revenue Growth Chart */}
            <Card className="lg:col-span-2 bg-[#252536] border-[#3A3A4C]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-medium text-white">Revenue Growth</CardTitle>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  Weekly
                  <ChevronDown className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                {/* Tooltip indicator */}
                <div className="flex items-center gap-4 mb-4">
                  <Badge variant="outline" className="bg-[#1E1E2E] border-[#3A3A4C] text-white">
                    Monday | 8:45pm
                  </Badge>
                  <span className="text-emerald-400 font-bold">$3,201</span>
                  <span className="text-xs text-muted-foreground">Total</span>
                </div>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#3A3A4C" vertical={false} />
                      <XAxis 
                        dataKey="day" 
                        tick={{ fontSize: 12, fill: '#9A9AAA' }}
                        axisLine={{ stroke: '#3A3A4C' }}
                      />
                      <YAxis 
                        tick={{ fontSize: 12, fill: '#9A9AAA' }}
                        axisLine={{ stroke: '#3A3A4C' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#252536', 
                          border: '1px solid #3A3A4C',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#8B7CF6" 
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 6, fill: '#8B7CF6' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="orders" 
                        stroke="#6EC3F4" 
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 6, fill: '#6EC3F4' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Customer Happiness */}
            <Card className="bg-[#252536] border-[#3A3A4C]">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium text-white">Customer Happiness</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[180px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={satisfactionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                      >
                        {satisfactionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">88%</p>
                      <p className="text-xs text-muted-foreground">Delightful</p>
                    </div>
                  </div>
                </div>
                {/* Legend */}
                <div className="space-y-2 mt-4">
                  {satisfactionData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-muted-foreground">{item.name}</span>
                      </div>
                      <span className="text-sm text-white font-medium">
                        {item.name === 'Delightful' ? '10,567' : item.name === 'Satisfactory' ? '8,567' : '2,567'}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Orders Table */}
          <Card className="bg-[#252536] border-[#3A3A4C]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium text-white">Recent Orders</CardTitle>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                Filter
                <ChevronDown className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-[#3A3A4C] hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Order ID</TableHead>
                    <TableHead className="text-muted-foreground">Product</TableHead>
                    <TableHead className="text-muted-foreground">Customer</TableHead>
                    <TableHead className="text-muted-foreground">Price</TableHead>
                    <TableHead className="text-muted-foreground">Payment</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ordersData.map((order, index) => (
                    <TableRow key={index} className="border-[#3A3A4C] hover:bg-[#1E1E2E]">
                      <TableCell className="text-white">{order.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="text-white font-medium">{order.product}</p>
                          <p className="text-xs text-muted-foreground">Qty: {order.qty} | Color: {order.color}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/20 text-primary text-xs">
                              {order.customer.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-white text-sm">{order.customer.name}</p>
                            <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-white">{order.price}</TableCell>
                      <TableCell className="text-muted-foreground">{order.payment}</TableCell>
                      <TableCell>
                        <Badge 
                          className={`
                            ${order.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400' : ''}
                            ${order.status === 'Processing' ? 'bg-amber-500/20 text-amber-400' : ''}
                            ${order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-400' : ''}
                          `}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="text-muted-foreground h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
