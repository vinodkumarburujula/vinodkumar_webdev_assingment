import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import heroImage from "@/assets/blog-hero.jpg";

interface BlogHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const BlogHero = ({ searchQuery, onSearchChange }: BlogHeroProps) => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Blog Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 blog-hero-gradient opacity-90"></div>
        <div className="absolute inset-0 bg-background/10"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Tech Insights
          <span className="block text-3xl md:text-4xl font-normal text-white/90 mt-2">
            & Modern Development
          </span>
        </h1>
        
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover the latest trends, best practices, and insights in web development, 
          technology, and software engineering.
        </p>
        
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-12 bg-white/95 backdrop-blur border-0 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-blog-primary"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="h-12 px-8 bg-white text-blog-primary-dark hover:bg-white/90 font-semibold"
          >
            Browse All Posts
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="h-12 px-8 border-white/30 text-white hover:bg-white/10 hover:text-white"
          >
            Subscribe to Newsletter
          </Button>
        </div>
      </div>
    </section>
  );
};