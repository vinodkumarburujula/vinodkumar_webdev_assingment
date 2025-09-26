import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Clock, Calendar, Heart } from "lucide-react";

interface BlogStatsProps {
  views: number;
  readTime: string;
  publishDate: string;
  likes?: number;
  estimatedViews?: number;
}

export function BlogStats({ views, readTime, publishDate, likes = 0, estimatedViews }: BlogStatsProps) {
  return (
    <Card className="bg-gradient-to-r from-blog-primary/5 to-blog-secondary/5 border-blog-primary/20">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              <span>{views.toLocaleString()} views</span>
            </div>
            
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{readTime} read</span>
            </div>
            
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{new Date(publishDate).toLocaleDateString()}</span>
            </div>

            {likes > 0 && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Heart className="w-4 h-4 text-red-500" />
                <span>{likes} likes</span>
              </div>
            )}
          </div>

          {estimatedViews && estimatedViews > views && (
            <Badge variant="secondary" className="animate-pulse-glow">
              Trending
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}