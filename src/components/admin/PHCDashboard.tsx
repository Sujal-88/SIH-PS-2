import { Users, Activity, Syringe, AlertCircle, LayoutDashboard, Calendar, FileText, Settings, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface PHCDashboardProps {
  onNavigate: (screen: string) => void;
}

const metricsData = [
  { label: "Total Patients", value: "1,247", icon: Users, color: "#2E7D32", change: "+12%" },
  { label: "Active ASHA Workers", value: "24", icon: Activity, color: "#1976D2", change: "+2" },
  { label: "Vaccinations (MTD)", value: "342", icon: Syringe, color: "#FFC107", change: "+8%" },
  { label: "High-Risk Patients", value: "89", icon: AlertCircle, color: "#DC2626", change: "-3%" },
];

const visitData = [
  { month: "Jun", visits: 280 },
  { month: "Jul", visits: 320 },
  { month: "Aug", visits: 350 },
  { month: "Sep", visits: 410 },
  { month: "Oct", visits: 380 },
];

const demographicsData = [
  { name: "0-5 years", value: 180, color: "#2E7D32" },
  { name: "6-18 years", value: 250, color: "#1976D2" },
  { name: "19-40 years", value: 520, color: "#FFC107" },
  { name: "41-60 years", value: 220, color: "#8B5CF6" },
  { name: "60+ years", value: 77, color: "#DC2626" },
];

const vaccinationTrendData = [
  { week: "Week 1", vaccinations: 45 },
  { week: "Week 2", vaccinations: 52 },
  { week: "Week 3", vaccinations: 48 },
  { week: "Week 4", vaccinations: 61 },
];

const ashaWorkers = [
  { name: "Sunita Devi", village: "Rampur", patients: 52, lastSync: "2 hours ago", status: "active" },
  { name: "Rekha Sharma", village: "Shivpur", patients: 48, lastSync: "5 hours ago", status: "active" },
  { name: "Geeta Singh", village: "Nayagaon", patients: 43, lastSync: "1 day ago", status: "pending" },
  { name: "Anita Kumar", village: "Rampur", patients: 55, lastSync: "3 hours ago", status: "active" },
];

export function PHCDashboard({ onNavigate }: PHCDashboardProps) {
  return (
    <div className="min-h-screen w-full bg-background">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border z-10">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#2E7D32] rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg">PHC Admin</h2>
              <p className="text-xs text-muted-foreground">Rampur District</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-lg">
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            <button 
              onClick={() => onNavigate("asha-management")}
              className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-lg"
            >
              <Users className="w-5 h-5" />
              <span>ASHA Workers</span>
            </button>
            <button 
              onClick={() => onNavigate("patient-database")}
              className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-lg"
            >
              <Activity className="w-5 h-5" />
              <span>Patients</span>
            </button>
            <button 
              onClick={() => onNavigate("phc-reports")}
              className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-lg"
            >
              <FileText className="w-5 h-5" />
              <span>Reports</span>
            </button>
            <button 
              onClick={() => onNavigate("phc-settings")}
              className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-lg"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </nav>
        </div>
        
        <div className="absolute bottom-6 left-6 right-6">
          <button 
            onClick={() => onNavigate("role-login")}
            className="w-full flex items-center gap-3 px-4 py-3 text-destructive hover:bg-destructive/10 rounded-lg"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back, Dr. Rajesh Kumar</p>
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {metricsData.map((metric, index) => (
            <Card key={index} className="shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl`} style={{ backgroundColor: `${metric.color}15` }}>
                    <metric.icon className="w-6 h-6" style={{ color: metric.color }} />
                  </div>
                  <Badge 
                    variant="outline" 
                    className={metric.change.startsWith('+') ? 'text-green-600 border-green-600' : 'text-red-600 border-red-600'}
                  >
                    {metric.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                  <p className="text-3xl">{metric.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Charts Row 1 */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Monthly Visits */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Monthly Visits Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={visitData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="visits" fill="#2E7D32" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          {/* Demographics */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Patient Demographics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={demographicsData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => entry.name}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {demographicsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Charts Row 2 */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Vaccination Trends */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Vaccination Trends (October)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={vaccinationTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="vaccinations" stroke="#1976D2" strokeWidth={2} dot={{ fill: '#1976D2', r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          {/* ASHA Workers Table */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Active ASHA Workers</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Village</TableHead>
                    <TableHead>Patients</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ashaWorkers.map((worker, index) => (
                    <TableRow key={index}>
                      <TableCell>{worker.name}</TableCell>
                      <TableCell>{worker.village}</TableCell>
                      <TableCell>{worker.patients}</TableCell>
                      <TableCell>
                        <Badge 
                          className={worker.status === 'active' 
                            ? 'bg-green-500 hover:bg-green-600' 
                            : 'bg-yellow-500 hover:bg-yellow-600'
                          }
                        >
                          {worker.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
