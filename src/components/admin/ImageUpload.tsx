import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  onImagesChange: (images: File[]) => void;
  maxImages?: number;
  existingImages?: string[];
}

export function ImageUpload({ onImagesChange, maxImages = 10, existingImages = [] }: ImageUploadProps) {
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newImages = [...uploadedImages, ...acceptedFiles].slice(0, maxImages);
    setUploadedImages(newImages);
    onImagesChange(newImages);

    // Create preview URLs
    const newPreviewUrls = acceptedFiles.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...newPreviewUrls].slice(0, maxImages));
  }, [uploadedImages, maxImages, onImagesChange]);

  const removeImage = (index: number) => {
    const newImages = uploadedImages.filter((_, i) => i !== index);
    const newPreviews = previewUrls.filter((_, i) => i !== index);
    
    // Revoke the URL to prevent memory leaks
    URL.revokeObjectURL(previewUrls[index]);
    
    setUploadedImages(newImages);
    setPreviewUrls(newPreviews);
    onImagesChange(newImages);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: maxImages,
    multiple: true
  });

  return (
    <div className="space-y-4">
      <Card 
        className={`border-2 border-dashed transition-all cursor-pointer ${
          isDragActive 
            ? 'border-blog-primary bg-blog-primary/5' 
            : 'border-muted-foreground/25 hover:border-blog-primary/50'
        }`}
        {...getRootProps()}
      >
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <input {...getInputProps()} />
          <div className="w-12 h-12 rounded-full bg-blog-primary/10 flex items-center justify-center mb-4">
            <Upload className="w-6 h-6 text-blog-primary" />
          </div>
          
          {isDragActive ? (
            <p className="text-blog-primary font-medium">Drop the images here...</p>
          ) : (
            <>
              <p className="text-foreground font-medium mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-muted-foreground text-sm">
                PNG, JPG, GIF, WEBP up to 10MB each
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                Maximum {maxImages} images
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {/* Image Previews */}
      {(previewUrls.length > 0 || existingImages.length > 0) && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Existing Images */}
          {existingImages.map((url, index) => (
            <Card key={`existing-${index}`} className="relative group">
              <CardContent className="p-2">
                <div className="aspect-square rounded-md overflow-hidden bg-muted">
                  <img 
                    src={url} 
                    alt={`Existing ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="destructive"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle existing image removal
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* New Uploaded Images */}
          {previewUrls.map((url, index) => (
            <Card key={`preview-${index}`} className="relative group">
              <CardContent className="p-2">
                <div className="aspect-square rounded-md overflow-hidden bg-muted">
                  <img 
                    src={url} 
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="destructive"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(index);
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
