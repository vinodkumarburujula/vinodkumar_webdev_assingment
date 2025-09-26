import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  MoreHorizontal,
  Calendar,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";

const mockPosts = [
  {
    id: "1",
    title: "Building Scalable React Applications with TypeScript",
    description: "Learn the essential practices and patterns for creating maintainable...",
    status: "published",
    author: "Sarah Johnson",
    publishDate: "2024-01-15",
    views: 1234,
    likes: 45,
    tags: ["React", "TypeScript", "Architecture"],
    readTime: "8 min"
  },
  {
    id: "2",
    title: "Modern CSS Techniques for Better User Interfaces",
    description: "Explore the latest CSS features including Grid, Flexbox...",
    status: "published", 
    author: "Alex Chen",
    publishDate: "2024-01-12",
    views: 856,
    likes: 32,
    tags: ["CSS", "UI/UX", "Frontend"],
    readTime: "6 min"
  },
  {
    id: "3",
    title: "Database Design Patterns for Modern Applications",
    description: "Understanding database design patterns, normalization...",
    status: "draft",
    author: "Michael Rodriguez",
    publishDate: "2024-01-10",
    views: 0,
    likes: 0,
    tags: ["Database", "Backend", "Architecture"],
    readTime: "12 min"
  },
  {
    id: "4",
    title: "API Security Best Practices in 2024",
    description: "Comprehensive guide to securing your APIs with authentication...",
    status: "scheduled",
    author: "Emma Davis",
    publishDate: "2024-01-20",
    views: 0,
    likes: 0,
    tags: ["Security", "API", "Backend"],
    readTime: "10 min"
  }
];

export default function AdminPosts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      published: "bg-green-100 text-green-800 border-green-200",
      draft: "bg-yellow-100 text-yellow-800 border-yellow-200",
      scheduled: "bg-blue-100 text-blue-800 border-blue-200"
    };

    return (
      <Badge className={`${colors[status] || "bg-gray-100 text-gray-800"} border`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const filteredPosts = mockPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || post.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout 
      title="All Posts" 
      description="Manage and organize your blog posts"
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full sm:w-[300px]"
              />
            </div>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-border rounded-md bg-card text-card-foreground"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
            </select>

            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-border rounded-md bg-card text-card-foreground"
            >
              <option value="date">Sort by Date</option>
              <option value="views">Sort by Views</option>
              <option value="likes">Sort by Likes</option>
              <option value="title">Sort by Title</option>
            </select>
          </div>

          <Button asChild>
            <Link to="/admin/new">
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Link>
          </Button>
        </div>

        {/* Posts Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Posts ({filteredPosts.length})</span>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPosts.map((post, index) => (
                <div 
                  key={post.id} 
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-all animate-fade-in blog-card-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-foreground truncate">
                        {post.title}
                      </h3>
                      {getStatusBadge(post.status)}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {post.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.publishDate).toLocaleDateString()}
                      </span>
                      <span>By {post.author}</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.views.toLocaleString()} views
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {post.likes} likes
                      </span>
                      <span>{post.readTime}</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2">
                      {post.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {post.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{post.tags.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/blog/${post.id}`} target="_blank">
                        <Eye className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/admin/edit/${post.id}`}>
                        <Edit className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No posts found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || statusFilter !== "all" 
                    ? "Try adjusting your search criteria" 
                    : "Get started by creating your first post"
                  }
                </p>
                <Button asChild>
                  <Link to="/admin/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Post
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}