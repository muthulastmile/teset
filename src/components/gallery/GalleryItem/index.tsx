import { useState } from 'react';
import { GalleryActions } from './GalleryActions';
import { GalleryImage } from './GalleryImage';
import { GalleryItemContent } from './GalleryItemContent';
import { DeleteDialog } from './DeleteDialog';
import { formatDate } from '@/lib/utils/date';

interface GalleryItemProps {
  id: string;
  title: string;
  imageUrl: string;
  categories: string[];
  createdAt: string;
  onDelete?: (id: string) => void;
}

export function GalleryItem({ 
  id, 
  title, 
  imageUrl, 
  categories,
  createdAt,
  onDelete 
}: GalleryItemProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${title}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title,
        text: 'Check out this architectural visualization!',
        url: imageUrl,
      });
    }
  };

  return (
    <>
      <div 
        className="group relative bg-white rounded-lg overflow-hidden border border-[#d6d8ff] transition-all hover:shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <GalleryImage imageUrl={imageUrl} title={title} isHovered={isHovered}>
          <GalleryActions
            isVisible={isHovered}
            onDownload={handleDownload}
            onShare={handleShare}
            onDelete={() => setShowDeleteDialog(true)}
          />
        </GalleryImage>

        <GalleryItemContent
          title={title}
          formattedDate={formatDate(createdAt)}
          categories={categories}
        />
      </div>

      <DeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={() => {
          onDelete?.(id);
          setShowDeleteDialog(false);
        }}
      />
    </>
  );
}