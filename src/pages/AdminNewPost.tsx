import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useToast } from "@/hooks/use-toast";
import { 
  Save, 
  Eye, 
  Send, 
  X,
  Plus,
  Calendar,
  Tag
} from "lucide-react";
import MDEditor from '@uiw/react-md-editor';

interface BlogPostForm {
  title: string;
  slug: string;
  description: string;
  content: string;
  tags: string[];
  author: string;
  publishDate: string;
  status: 'draft' | 'published' | 'scheduled';
  featuredImage?: string;
  images: File[];
}

export default function AdminNewPost() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<BlogPostForm>({
    title: "",
    slug: "",
    description: "",
    content: "# Your Blog Post Title\n\nStart writing your content here...\n\n## Section Header\n\nAdd your content with **bold text**, *italic text*, and [links](https://example.com).\n\n### Code Example\n\n```javascript\nconst example = 'Hello World';\nconsole.log(example);\n```\n\n### Image Example\n\n![Alt text](https://via.placeholder.com/600x300)\n\n> This is a blockquote for highlighting important information.\n\n- List item 1\n- List item 2\n- List item 3\n\n1. Numbered list item\n2. Another item\n3. Final item",
    tags: [],
    author: "Admin User",
    publishDate: new Date().toISOString().split('T')[0],
    status: 'draft',
    images: []
  });
  
  const [newTag, setNewTag] = useState("");
  const [isPreview, setIsPreview] = useState(false);

  // Auto-generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: generateSlug(title)
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSave = (status: 'draft' | 'published' | 'scheduled') => {
    // Validation
    if (!formData.title.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a title for your post.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.content.trim()) {
      toast({
        title: "Validation Error", 
        description: "Please add some content to your post.",
        variant: "destructive"
      });
      return;
    }

    // Here you would save to Supabase
    console.log("Saving post:", { ...formData, status });
    
    toast({
      title: "Success!",
      description: `Post ${status === 'published' ? 'published' : status === 'scheduled' ? 'scheduled' : 'saved as draft'} successfully.`,
    });
  };

  return (
    <AdminLayout 
      title="Create New Post" 
      description="Write and publish a new blog post"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant={isPreview ? "outline" : "default"}
              onClick={() => setIsPreview(false)}
            >
              Edit
            </Button>
            <Button
              variant={isPreview ? "default" : "outline"}
              onClick={() => setIsPreview(true)}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleSave('draft')}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline" onClick={() => handleSave('scheduled')}>
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
            <Button onClick={() => handleSave('published')}>
              <Send className="w-4 h-4 mr-2" />
              Publish
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {!isPreview ? (
              <>
                {/* Title and Metadata */}
                <Card>
                  <CardHeader>
                    <CardTitle>Post Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Enter your post title..."
                        className="text-lg font-semibold"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="slug">URL Slug</Label>
                      <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                        placeholder="post-url-slug"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Brief description of your post..."
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Content Editor */}
                <Card>
                  <CardHeader>
                    <CardTitle>Content *</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div data-color-mode="light">
                      <MDEditor
                        value={formData.content}
                        onChange={(val) => setFormData(prev => ({ ...prev, content: val || '' }))}
                        height={500}
                        preview="edit"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Image Upload */}
                <Card>
                  <CardHeader>
                    <CardTitle>Images</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ImageUpload
                      onImagesChange={(images) => setFormData(prev => ({ ...prev, images }))}
                      maxImages={10}
                    />
                  </CardContent>
                </Card>
              </>
            ) : (
              /* Preview Mode */
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="text-3xl">{formData.title || "Untitled Post"}</CardTitle>
                  {formData.description && (
                    <p className="text-muted-foreground text-lg">{formData.description}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <div data-color-mode="light">
                    <MDEditor.Markdown source={formData.content} />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publishing Options */}
            <Card>
              <CardHeader>
                <CardTitle>Publishing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="publishDate">Publish Date</Label>
                  <Input
                    id="publishDate"
                    type="date"
                    value={formData.publishDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, publishDate: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add a tag..."
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  />
                  <Button onClick={addTag} size="sm">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}