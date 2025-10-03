import { useState } from "react";
import { ArrowLeft, FileText, Download, Calendar as CalendarIcon, TrendingUp, Users, Activity, FileBarChart, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface PHCReportsProps {
  onNavigate: (screen: string) => void;
}

export function PHCReports({ onNavigate }: PHCReportsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedReport, setSelectedReport] = useState("overview");

  // Sample data for charts
  const monthlyVisitsData = [
    { month: "Jan", visits: 245 },
    { month: "Feb", visits: 289 },
    { month: "Mar", visits: 312 },
    { month: "Apr", visits: 298 },
    { month: "May", visits: 335 },
    { month: "Jun", visits: 356 },
  ];

  const patientsByCategory = [
    { name: "Pregnant Women", value: 145, color: "#F57C00" },
    { name: "Children", value: 98, color: "#FFB74D" },
    { name: "Elderly", value: 78, color: "#FF9E80" },
    { name: "General", value: 234, color: "#FFCC80" },
  ];

  const ashaPerformance = [
    { name: "Sunita Devi", visits: 85, patients: 45, completion: 94 },
    { name: "Radha Singh", visits: 78, patients: 42, completion: 89 },
    { name: "Geeta Kumari", visits: 92, patients: 48, completion: 96 },
    { name: "Asha Rani", visits: 71, patients: 38, completion: 87 },
  ];

  const healthIndicators = [
    { indicator: "ANC Registrations", current: 45, target: 50, percentage: 90 },
    { indicator: "Immunization Coverage", current: 187, target: 200, percentage: 93 },
    { indicator: "TB Screening", current: 156, target: 150, percentage: 104 },
    { indicator: "Maternal Health Visits", current: 234, target: 250, percentage: 94 },
  ];

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF9E80] to-[#F57C00] text-white px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => onNavigate("phc-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl">Reports & Analytics</h1>
            <p className="text-white/80 mt-1">रिपोर्ट और विश्लेषण</p>
          </div>
          <button className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
            <Download className="w-5 h-5" />
          </button>
        </div>

        {/* Period Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedPeriod("week")}
            className={`px-4 py-2 rounded-lg ${
              selectedPeriod === "week"
                ? "bg-white text-primary"
                : "bg-white/20 text-white"
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setSelectedPeriod("month")}
            className={`px-4 py-2 rounded-lg ${
              selectedPeriod === "month"
                ? "bg-white text-primary"
                : "bg-white/20 text-white"
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setSelectedPeriod("quarter")}
            className={`px-4 py-2 rounded-lg ${
              selectedPeriod === "quarter"
                ? "bg-white text-primary"
                : "bg-white/20 text-white"
            }`}
          >
            Quarter
          </button>
          <button
            onClick={() => setSelectedPeriod("year")}
            className={`px-4 py-2 rounded-lg ${
              selectedPeriod === "year"
                ? "bg-white text-primary"
                : "bg-white/20 text-white"
            }`}
          >
            Year
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl">555</p>
                  <p className="text-sm text-muted-foreground">Total Patients</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <Activity className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl">356</p>
                  <p className="text-sm text-muted-foreground">This Month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-accent/20 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl">1,247</p>
                  <p className="text-sm text-muted-foreground">Total Visits</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl">92%</p>
                  <p className="text-sm text-muted-foreground">Completion</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Reports Tabs */}
        <Tabs defaultValue="visits" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="visits">Visits</TabsTrigger>
            <TabsTrigger value="patients">Patients</TabsTrigger>
            <TabsTrigger value="asha">ASHA</TabsTrigger>
            <TabsTrigger value="health">Health Indicators</TabsTrigger>
          </TabsList>

          {/* Visits Report */}
          <TabsContent value="visits" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Visit Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyVisitsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="visits" fill="#F57C00" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Visit Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p>Home Visits</p>
                      <p className="text-sm text-muted-foreground">Total this month</p>
                    </div>
                    <p className="text-2xl">234</p>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p>PHC Visits</p>
                      <p className="text-sm text-muted-foreground">Total this month</p>
                    </div>
                    <p className="text-2xl">122</p>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p>Follow-up Required</p>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                    <Badge className="bg-primary">45</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Patients Report */}
          <TabsContent value="patients" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Patient Distribution by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={patientsByCategory}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {patientsByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Patient Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {patientsByCategory.map((category) => (
                    <div key={category.name} className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <p>{category.name}</p>
                      </div>
                      <p className="text-2xl">{category.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ASHA Performance Report */}
          <TabsContent value="asha" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>ASHA Worker Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {ashaPerformance.map((asha, index) => (
                    <div key={index} className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p>{asha.name}</p>
                          <p className="text-sm text-muted-foreground">ASHA-{String(index + 1).padStart(3, "0")}</p>
                        </div>
                        <Badge className={asha.completion >= 90 ? "bg-primary" : "bg-secondary text-black"}>
                          {asha.completion}% Complete
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl">{asha.visits}</p>
                          <p className="text-sm text-muted-foreground">Visits</p>
                        </div>
                        <div>
                          <p className="text-2xl">{asha.patients}</p>
                          <p className="text-sm text-muted-foreground">Patients</p>
                        </div>
                        <div>
                          <p className="text-2xl">{asha.completion}%</p>
                          <p className="text-sm text-muted-foreground">Target</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Health Indicators Report */}
          <TabsContent value="health" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Key Health Indicators</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {healthIndicators.map((indicator, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p>{indicator.indicator}</p>
                        <Badge className={indicator.percentage >= 100 ? "bg-primary" : "bg-secondary text-black"}>
                          {indicator.percentage}%
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-muted rounded-full h-3 overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full transition-all"
                            style={{ width: `${Math.min(indicator.percentage, 100)}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {indicator.current}/{indicator.target}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Health Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p>Immunization Drive</p>
                      <p className="text-sm text-muted-foreground">Children covered</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl">187</p>
                      <Badge className="mt-1 bg-primary">Active</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p>Maternal Health Camp</p>
                      <p className="text-sm text-muted-foreground">Women screened</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl">78</p>
                      <Badge className="mt-1 bg-secondary text-black">Completed</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p>TB Awareness Program</p>
                      <p className="text-sm text-muted-foreground">People reached</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl">245</p>
                      <Badge className="mt-1 bg-primary">Active</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Download Reports Section */}
        <Card>
          <CardHeader>
            <CardTitle>Download Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <Button className="w-full justify-between bg-primary hover:bg-primary/90">
                <span className="flex items-center gap-2">
                  <FileBarChart className="w-5 h-5" />
                  Monthly Summary Report
                </span>
                <Download className="w-5 h-5" />
              </Button>
              <Button className="w-full justify-between bg-card hover:bg-muted" variant="outline">
                <span className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Patient Database Export
                </span>
                <Download className="w-5 h-5" />
              </Button>
              <Button className="w-full justify-between bg-card hover:bg-muted" variant="outline">
                <span className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  ASHA Performance Report
                </span>
                <Download className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
