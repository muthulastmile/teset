import { Download, Share2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface GalleryActionsProps {
  isVisible: boolean;
  onDownload: () => void;
  onShare: () => void;
  onDelete: () => void;
}

export function GalleryActions({ 
  isVisible, 
  onDownload, 
  onShare, 
  onDelete 
}: GalleryActionsProps) {
  return (
    <div className={cn(
      "absolute inset-0 bg-black/40 transition-opacity flex items-center justify-center gap-1",
      isVisible ? "opacity-100" : "opacity-0"
    )}>
      <Button
        size="sm"
        variant="ghost"
        onClick={onDownload}
        className="text-white hover:bg-white/20"
      >
        <Download className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={onShare}
        className="text-white hover:bg-white/20"
      >
        <Share2 className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={onDelete}
        className="text-white hover:bg-white/20"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}