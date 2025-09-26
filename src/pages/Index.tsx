import { useState, useMemo } from "react";
import { BlogHeader } from "@/components/BlogHeader";
import { BlogHero } from "@/components/BlogHero";
import { BlogCard } from "@/components/BlogCard";

// Mock blog data - this will be replaced with Supabase data
const mockBlogPosts = [
  {
    id: "1",
    title: "Building Scalable React Applications with TypeScript",
    description: "Learn the essential practices and patterns for creating maintainable, performant React applications using TypeScript. From project structure to performance optimization.",
    publishDate: "2024-01-15",
    author: "Sarah Johnson",
    tags: ["React", "TypeScript", "Architecture", "Best Practices"],
    slug: "building-scalable-react-applications-typescript",
    readTime: "8 min",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop"
  },
  {
    id: "2", 
    title: "Modern CSS Techniques for Better User Interfaces",
    description: "Explore the latest CSS features including Grid, Flexbox, and custom properties to create beautiful, responsive user interfaces that work across all devices.",
    publishDate: "2024-01-12",
    author: "Alex Chen",
    tags: ["CSS", "UI/UX", "Responsive Design", "Frontend"],
    slug: "modern-css-techniques-better-ui",
    readTime: "6 min",
    imageUrl: "https://images.unsplash.com/photo-1545670723-196ed0954986?w=800&h=400&fit=crop"
  },
  {
    id: "3",
    title: "Database Design Patterns for Modern Applications",
    description: "Understanding database design patterns, normalization, and optimization techniques for building robust backend systems that scale with your application.",
    publishDate: "2024-01-10",
    author: "Michael Rodriguez",
    tags: ["Database", "Backend", "Architecture", "PostgreSQL"],
    slug: "database-design-patterns-modern-apps",
    readTime: "12 min",
    imageUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop"
  },
  {
    id: "4",
    title: "API Security Best Practices in 2024",
    description: "Comprehensive guide to securing your APIs with authentication, authorization, rate limiting, and other essential security measures for modern web applications.",
    publishDate: "2024-01-08",
    author: "Emma Davis", 
    tags: ["Security", "API", "Backend", "Authentication"],
    slug: "api-security-best-practices-2024",
    readTime: "10 min",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop"
  },
  {
    id: "5",
    title: "Introduction to Microservices Architecture",
    description: "Learn when and how to implement microservices architecture, including service communication, data management, and deployment strategies for distributed systems.",
    publishDate: "2024-01-05",
    author: "David Kim",
    tags: ["Microservices", "Architecture", "DevOps", "Scalability"],
    slug: "introduction-microservices-architecture",
    readTime: "15 min",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop"
  },
  {
    id: "6",
    title: "Performance Optimization for Single Page Applications",
    description: "Techniques for optimizing SPA performance including code splitting, lazy loading, caching strategies, and bundle optimization for faster user experiences.",
    publishDate: "2024-01-03",
    author: "Lisa Park",
    tags: ["Performance", "SPA", "Optimization", "JavaScript"],
    slug: "performance-optimization-spa",
    readTime: "9 min",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop"
  }
];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    mockBlogPosts.forEach(post => {
      post.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags);
  }, []);

  const filteredPosts = useMemo(() => {
    return mockBlogPosts.filter(post => {
      const matchesSearch = searchQuery === "" || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesTag = selectedTag === null || post.tags.includes(selectedTag);
      
      return matchesSearch && matchesTag;
    });
  }, [searchQuery, selectedTag]);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader 
        selectedTag={selectedTag}
        onTagChange={setSelectedTag}
        availableTags={availableTags}
      />
      
      <BlogHero 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <main className="container mx-auto px-4 py-12">
        {/* Results Summary */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {filteredPosts.length === mockBlogPosts.length ? "Latest Posts" : "Search Results"}
          </h2>
          <p className="text-muted-foreground">
            {filteredPosts.length === 0 
              ? "No posts found matching your criteria."
              : `Showing ${filteredPosts.length} ${filteredPosts.length === 1 ? 'post' : 'posts'}`
            }
            {selectedTag && ` tagged with "${selectedTag}"`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-foreground mb-2">No posts found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search criteria or browse all posts.
            </p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedTag(null);
              }}
              className="text-blog-primary hover:text-blog-primary-dark transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
