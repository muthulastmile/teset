// import { Play, Clock } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LibraryItem } from "@/types/surfaceLibrary";
import { ProductItem } from "@/types/productLibrary";

interface CardProps {
  library: LibraryItem | ProductItem,
  thumbnailWidth: string,
  thumbnailHeight: string,
  width: string,
  height: string,
  showFullDescription: boolean
}

export function Card({ library, thumbnailWidth, thumbnailHeight, width, height, showFullDescription=true}: CardProps) {
    const featureStyles = cn(
        "text-xs px-2 py-1 rounded",
        "text-[#37255b]/60 bg-[#d6d8ff]/20",
        "transition-colors duration-200",
        "group-hover:bg-[#d6d8ff]/30"
      );
  return (
    <div className="group bg-white border border-[#d6d8ff] rounded-lg overflow-hidden transition-all hover:shadow-lg flex flex-col h-full" style={{ width: width, height:height }}> 
        <img
            src={`/images/${library.img_thumbnail}`}
            style={{ width: thumbnailWidth, height: thumbnailHeight }}
            alt="Thumbnail"
        />

        <div className="p-4 flex flex-col h-full">
            {/* Content Section */}
            <div className="flex-grow">
                <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-semibold text-[#37255b] line-clamp-2">
                    {library.title}
                    </h3>
                    <Badge
                    variant="secondary"
                    className={cn(
                        "shrink-0",
                        library.category === "Wall" && "bg-emerald-100 text-emerald-700",
                        library.category === "Floor" && "bg-blue-100 text-blue-700"
                    )}
                    >
                    {library.category}
                    </Badge>
                </div>
                {showFullDescription &&
                    <p className="text-sm text-[#37255b]/70 line-clamp-2 mb-4">
                        {library.description}
                    </p>
                }
            </div>

            {showFullDescription && 
                <div className="flex items-start space-x-2 gap-2 mt-auto">
                    <Badge className={featureStyles}>{library.material}</Badge>
                    {'finish' in library ? <Badge className={featureStyles}>{library.finish}</Badge> : ""}
                    {'style' in library ? <Badge className={featureStyles}>{library.style}</Badge> : ""}
                    {'type' in library ? <Badge className={featureStyles}>{library.type}</Badge> : ""}
                    <Badge className={featureStyles}>{library.brand}</Badge>
                </div>
            }
        </div>
    </div>
  );
}
