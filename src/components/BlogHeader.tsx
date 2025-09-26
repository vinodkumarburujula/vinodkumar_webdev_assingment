import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Edit3, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogHeaderProps {
  selectedTag: string | null;
  onTagChange: (tag: string | null) => void;
  availableTags: string[];
}

export const BlogHeader = ({ selectedTag, onTagChange, availableTags }: BlogHeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg blog-gradient flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">TechBlog</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-foreground hover:text-blog-primary transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-blog-primary transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-muted-foreground hover:text-blog-primary transition-colors">
              Contact
            </Link>
          </nav>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin">
                <Edit3 className="w-4 h-4 mr-2" />
                Admin
              </Link>
            </Button>
            <Button size="sm" className="bg-blog-primary hover:bg-blog-primary-dark" asChild>
              <Link to="/admin/new">
                <PlusCircle className="w-4 h-4 mr-2" />
                New Post
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Tag Filter */}
        <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap">Filter by:</span>
          <Button
            variant={selectedTag === null ? "default" : "ghost"}
            size="sm"
            onClick={() => onTagChange(null)}
            className={selectedTag === null ? "bg-blog-primary hover:bg-blog-primary-dark" : ""}
          >
            All
          </Button>
          {availableTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTag === tag ? "default" : "secondary"}
              className={`cursor-pointer whitespace-nowrap ${
                selectedTag === tag 
                  ? "bg-blog-primary hover:bg-blog-primary-dark" 
                  : "hover:bg-secondary/80"
              }`}
              onClick={() => onTagChange(selectedTag === tag ? null : tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </header>
  );
};