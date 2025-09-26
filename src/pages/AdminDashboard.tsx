import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatsCard } from "@/components/admin/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Users, 
  Eye, 
  TrendingUp, 
  Clock,
  Edit,
  Trash2,
  MoreHorizontal
} from "lucide-react";
import { Link } from "react-router-dom";

// Mock data for dashboard
const stats = [
  {
    title: "Total Posts",
    value: "24",
    change: "+2 this week",
    icon: FileText,
    trend: "up" as const
  },
  {
    title: "Total Views", 
    value: "12,345",
    change: "+18% from last month",
    icon: Eye,
    trend: "up" as const
  },
  {
    title: "Active Readers",
    value: "1,234",
    change: "+5% from last week",
    icon: Users,
    trend: "up" as const
  },
  {
    title: "Avg. Read Time",
    value: "4.2 min",
    change: "+0.3 min from last month",
    icon: Clock,
    trend: "up" as const
  }
];

const recentPosts = [
  {
    id: "1",
    title: "Building Scalable React Applications with TypeScript",
    status: "published",
    views: "1,234",
    publishDate: "2024-01-15",
    author: "Sarah Johnson"
  },
  {
    id: "2", 
    title: "Modern CSS Techniques for Better User Interfaces",
    status: "published",
    views: "856",
    publishDate: "2024-01-12",
    author: "Alex Chen"
  },
  {
    id: "3",
    title: "Database Design Patterns for Modern Applications",
    status: "draft",
    views: "0",
    publishDate: "2024-01-10",
    author: "Michael Rodriguez"
  },
  {
    id: "4",
    title: "API Security Best Practices in 2024",
    status: "scheduled",
    views: "0",
    publishDate: "2024-01-20",
    author: "Emma Davis"
  }
];

export default function AdminDashboard() {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      published: "default",
      draft: "secondary", 
      scheduled: "outline"
    };
    
    const colors: Record<string, string> = {
      published: "bg-green-100 text-green-800",
      draft: "bg-yellow-100 text-yellow-800",
      scheduled: "bg-blue-100 text-blue-800"
    };

    return (
      <Badge className={colors[status] || "bg-gray-100 text-gray-800"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <AdminLayout 
      title="Dashboard" 
      description="Welcome back! Here's what's happening with your blog."
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={stat.title} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <StatsCard {...stat} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Posts */}
          <Card className="lg:col-span-2 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Posts</CardTitle>
                <CardDescription>
                  Manage your latest blog posts
                </CardDescription>
              </div>
              <Button asChild>
                <Link to="/admin/posts">
                  View All
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <div key={post.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium text-foreground truncate">
                          {post.title}
                        </h4>
                        {getStatusBadge(post.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>By {post.author}</span>
                        <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                        <span>{post.views} views</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" asChild>
                <Link to="/admin/new">
                  <FileText className="w-4 h-4 mr-2" />
                  Create New Post
                </Link>
              </Button>
              
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/admin/media">
                  <Eye className="w-4 h-4 mr-2" />
                  Manage Media
                </Link>
              </Button>
              
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/admin/analytics">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Link>
              </Button>
              
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/admin/settings">
                  <Users className="w-4 h-4 mr-2" />
                  Site Settings
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}