import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3,
  FileText, 
  Layout, 
  Plus, 
  MessageSquare,
  TrendingUp,
  Users
} from "lucide-react";
import { mockProjects, analyticsData } from "@/lib/constants";
import { BarChart } from "@/components/ui/chart";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const recentProjects = mockProjects.slice(0, 3);
  
  return (
    <DashboardShell>
      <PageHeader 
        heading="Dashboard" 
        subheading="Overview of your content performance"
      >
        <Button asChild>
          <Link to="/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Content
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Content
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockProjects.length}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Engagement Rate
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5.2%</div>
              <p className="text-xs text-muted-foreground">
                +0.3% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Content Conversions
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">43</div>
              <p className="text-xs text-muted-foreground">
                +8 from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Content Performance</CardTitle>
              <CardDescription>
                Compare content generation and engagement over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <BarChart 
                data={analyticsData} 
                categories={['contentGenerated', 'contentPublished']}
                index="labels"
                valueFormatter={(value) => `${value} pcs`}
                colors={["blue", "indigo"]}
                className="h-80"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>
                Your latest content projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="flex items-start gap-4">
                    <div className="rounded-md bg-primary/10 p-2">
                      {project.contentType === 'social-media' && <MessageSquare className="h-4 w-4 text-primary" />}
                      {project.contentType === 'email' && <Layout className="h-4 w-4 text-primary" />}
                      {project.contentType === 'blog' && <FileText className="h-4 w-4 text-primary" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {project.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {project.platform} • {project.status}
                      </p>
                    </div>
                  </div>
                ))}
                <Button asChild variant="outline" size="sm" className="w-full mt-2">
                  <Link to="/projects">View all projects</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Platform Analytics</CardTitle>
            <CardDescription>
              Content performance across different platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="engagement">
              <TabsList className="mb-4">
                <TabsTrigger value="engagement">Engagement</TabsTrigger>
                <TabsTrigger value="clicks">Clicks</TabsTrigger>
                <TabsTrigger value="conversions">Conversions</TabsTrigger>
              </TabsList>
              <TabsContent value="engagement" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="p-4 border rounded-lg flex items-center gap-4">
                    <div className="rounded-full bg-blue-100 dark:bg-blue-900 p-3">
                      <BarChart3 className="h-6 w-6 text-blue-700 dark:text-blue-300" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Instagram</p>
                      <p className="text-2xl font-bold">5.2%</p>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg flex items-center gap-4">
                    <div className="rounded-full bg-indigo-100 dark:bg-indigo-900 p-3">
                      <BarChart3 className="h-6 w-6 text-indigo-700 dark:text-indigo-300" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">LinkedIn</p>
                      <p className="text-2xl font-bold">3.8%</p>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg flex items-center gap-4">
                    <div className="rounded-full bg-green-100 dark:bg-green-900 p-3">
                      <BarChart3 className="h-6 w-6 text-green-700 dark:text-green-300" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Twitter</p>
                      <p className="text-2xl font-bold">4.5%</p>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg flex items-center gap-4">
                    <div className="rounded-full bg-orange-100 dark:bg-orange-900 p-3">
                      <BarChart3 className="h-6 w-6 text-orange-700 dark:text-orange-300" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Email</p>
                      <p className="text-2xl font-bold">22.3%</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="clicks">
                {/* Clicks content would go here */}
                <div className="h-96 flex items-center justify-center border rounded-lg">
                  <p className="text-muted-foreground">Clicks data visualization</p>
                </div>
              </TabsContent>
              <TabsContent value="conversions">
                {/* Conversions content would go here */}
                <div className="h-96 flex items-center justify-center border rounded-lg">
                  <p className="text-muted-foreground">Conversions data visualization</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}