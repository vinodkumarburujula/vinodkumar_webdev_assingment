import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, User, Clock, Share2, Heart, Bookmark } from "lucide-react";
import { BlogHeader } from "@/components/BlogHeader";
import { BlogStats } from "@/components/BlogStats";
import { ReadingProgress } from "@/components/ReadingProgress";

// Mock data - this will be replaced with Supabase data
const mockBlogPost = {
  id: "1",
  title: "Building Scalable React Applications with TypeScript",
  content: `
    <p>In today's rapidly evolving web development landscape, building scalable React applications has become more crucial than ever. This comprehensive guide will walk you through the essential practices and patterns that will help you create maintainable, performant, and scalable React applications using TypeScript.</p>

    <h2>Why TypeScript for React?</h2>
    <p>TypeScript brings static typing to JavaScript, which provides numerous benefits when building large-scale React applications:</p>
    
    <ul>
      <li><strong>Type Safety:</strong> Catch errors at compile time rather than runtime</li>
      <li><strong>Better IDE Support:</strong> Enhanced autocomplete, refactoring, and navigation</li>
      <li><strong>Self-Documenting Code:</strong> Types serve as inline documentation</li>
      <li><strong>Improved Maintainability:</strong> Easier to refactor and maintain large codebases</li>
    </ul>

    <h2>Setting Up Your Project Structure</h2>
    <p>A well-organized project structure is the foundation of a scalable application. Here's a recommended folder structure:</p>
    
    <pre><code>src/
├── components/
│   ├── ui/          # Reusable UI components
│   ├── forms/       # Form components
│   └── layout/      # Layout components
├── pages/           # Page components
├── hooks/           # Custom hooks
├── utils/           # Utility functions
├── types/           # TypeScript type definitions
├── services/        # API calls and external services
└── store/           # State management</code></pre>

    <h2>Component Design Patterns</h2>
    <p>When building scalable React applications, following consistent design patterns is essential. Here are some key patterns to consider:</p>

    <h3>1. Compound Components</h3>
    <p>This pattern allows you to create components that work together seamlessly, providing flexibility while maintaining a clean API.</p>

    <h3>2. Render Props</h3>
    <p>Render props enable code reuse by sharing logic between components through a function prop.</p>

    <h3>3. Custom Hooks</h3>
    <p>Extract component logic into reusable custom hooks to promote code reuse and separation of concerns.</p>

    <h2>State Management at Scale</h2>
    <p>As your application grows, managing state becomes increasingly complex. Consider these approaches:</p>
    
    <ul>
      <li><strong>React Context:</strong> Great for theme, user authentication, and other global state</li>
      <li><strong>Zustand:</strong> Lightweight and flexible state management solution</li>
      <li><strong>Redux Toolkit:</strong> Ideal for complex applications with predictable state updates</li>
    </ul>

    <h2>Performance Optimization</h2>
    <p>Performance is crucial for user experience. Here are key optimization techniques:</p>
    
    <ul>
      <li>Use React.memo for expensive components</li>
      <li>Implement code splitting with React.lazy</li>
      <li>Optimize bundle size with tree shaking</li>
      <li>Use useCallback and useMemo judiciously</li>
    </ul>

    <h2>Testing Strategy</h2>
    <p>A comprehensive testing strategy ensures your application remains reliable as it scales:</p>
    
    <ul>
      <li><strong>Unit Tests:</strong> Test individual components and functions</li>
      <li><strong>Integration Tests:</strong> Test component interactions</li>
      <li><strong>E2E Tests:</strong> Test complete user workflows</li>
    </ul>

    <h2>Conclusion</h2>
    <p>Building scalable React applications requires careful planning, consistent patterns, and the right tools. TypeScript provides the type safety and developer experience needed for large applications, while following established patterns ensures your codebase remains maintainable as it grows.</p>

    <p>Remember, scalability isn't just about handling more users—it's about creating a codebase that can evolve with your product and team. Start with these fundamentals, and you'll be well on your way to building robust, scalable React applications.</p>
  `,
  publishDate: "2024-01-15",
  author: "Sarah Johnson",
  tags: ["React", "TypeScript", "Architecture", "Best Practices"],
  readTime: "8 min",
  slug: "building-scalable-react-applications-typescript"
};

export default function BlogPost() {
  const { slug } = useParams();
  
  // In a real app, you'd fetch the post based on the slug
  const post = mockBlogPost;

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ReadingProgress />
      <BlogHeader 
        selectedTag={null}
        onTagChange={() => {}}
        availableTags={[]}
      />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Blog Stats */}
        <div className="mb-8 animate-fade-in">
          <BlogStats 
            views={1234}
            readTime={post.readTime}
            publishDate={post.publishDate} 
            likes={45}
            estimatedViews={1500}
          />
        </div>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge 
                key={tag} 
                className="bg-blog-primary/10 text-blog-primary-dark hover:bg-blog-primary/20"
              >
                {tag}
              </Badge>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.publishDate).toLocaleDateString()}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} read</span>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
            <Button variant="outline" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              Like
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </header>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none">
          <div 
            className="text-foreground leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Related Posts or CTA */}
        <footer className="mt-12 pt-8 border-t border-border">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Enjoyed this article?</h3>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter for more insights on modern web development.
            </p>
            <Button className="bg-blog-primary hover:bg-blog-primary-dark">
              Subscribe Now
            </Button>
          </div>
        </footer>
      </main>
    </div>
  );
}