import { useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { typography } from '@/lib/constants/typography';

interface GalleryItemProps {
  id: string;
  roomstyle: string;
  s3_path: string;
  color: string;
  room_type: string;
  created_at: string;
}

export function GalleryItem({
  id,
  roomstyle,
  s3_path,
  color,
  room_type,
  created_at,
}: GalleryItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = s3_path;
    link.download = `${roomstyle}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: roomstyle,
        text: 'Check out this architectural visualization!',
        url: s3_path,
      });
    }
  };

  const formattedDate = new Date(created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <div
        className="group relative bg-white rounded-lg overflow-hidden border border-[#d6d8ff] transition-all hover:shadow-lg mb-1"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        id={id}
      >
        <div className="aspect-[4/3] relative overflow-hidden">
          <img
            src={s3_path}
            alt={roomstyle}
            className={cn(
              'object-cover w-full h-full transition-transform duration-300',
              isHovered && 'scale-105'
            )}
          />
          <div
            className={cn(
              'absolute inset-0 bg-black/40 transition-opacity flex items-center justify-center gap-2',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
          >
            <Button
              size="icon"
              variant="ghost"
              onClick={handleDownload}
              className="text-white hover:bg-white/20"
            >
              <Download className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleShare}
              className="text-white hover:bg-white/20"
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-4">
          <h3 className={cn(typography.heading.card, 'mb-2')}>{roomstyle}</h3>
          <p className={cn(typography.body.small, 'mb-3')}>{formattedDate}</p>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant="secondary"
              className="bg-[#d6d8ff] text-[#4120a9] hover:bg-[#d6d8ff]/80"
            >
              {color !== '' ? color : 'no color'}
            </Badge>
            <Badge
              variant="secondary"
              className="bg-[#d6d8ff] text-[#4120a9] hover:bg-[#d6d8ff]/80"
            >
              {room_type !== '' ? room_type : 'no room type'}
            </Badge>
          </div>
        </div>
      </div>
    </>
  );
}
