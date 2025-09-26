import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogPost {
  id: string;
  title: string;
  description: string;
  publishDate: string;
  author: string;
  tags: string[];
  slug: string;
  readTime?: string;
  imageUrl?: string;
}

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <Link to={`/blog/${post.slug}`} className="block group">
      <Card className="blog-card-hover border-0 bg-card/80 backdrop-blur-sm h-full">
        {post.imageUrl && (
          <div className="relative h-48 overflow-hidden rounded-t-lg">
            <img 
              src={post.imageUrl} 
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 blog-gradient opacity-20"></div>
          </div>
        )}
        
        <CardHeader className="pb-3">
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="text-xs bg-blog-primary/10 text-blog-primary-dark hover:bg-blog-primary/20"
              >
                {tag}
              </Badge>
            ))}
          </div>
          
          <h3 className="text-xl font-bold text-card-foreground group-hover:text-blog-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
            {post.description}
          </p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{post.author}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(post.publishDate).toLocaleDateString()}</span>
              </div>
              
              {post.readTime && (
                <span>{post.readTime} read</span>
              )}
            </div>
            
            <ArrowRight className="w-4 h-4 text-blog-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};