// import { Play, Clock } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Tutorial } from "@/types/tutorial";
// import { formatDuration } from '@/lib/utils/duration';
import { Link } from "react-router-dom";
import ReactPlayer from "react-player";

interface TutorialCardProps {
  tutorial: Tutorial;
}

export function TutorialCard({ tutorial }: TutorialCardProps) {
  return (
    <div className="group bg-white border border-[#d6d8ff] rounded-lg overflow-hidden transition-all hover:shadow-lg">
      <ReactPlayer
        url={tutorial.thumbnail}
        controls
        width="100%"
        height="auto"
      />

      <div className="p-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="font-semibold text-[#37255b] line-clamp-2">
            {tutorial.title}
          </h3>
          <Badge
            variant="secondary"
            className={cn(
              "shrink-0",
              tutorial.difficulty === "Beginner" &&
                "bg-emerald-100 text-emerald-700",
              tutorial.difficulty === "Intermediate" &&
                "bg-blue-100 text-blue-700",
              tutorial.difficulty === "Advanced" &&
                "bg-purple-100 text-purple-700"
            )}
          >
            {tutorial.difficulty}
          </Badge>
        </div>

        <p className="text-sm text-[#37255b]/70 line-clamp-2 mb-4">
          {tutorial.description}
        </p>

        <Button
          variant="ghost"
          className="w-full border-[#4120a9] text-[#4120a9] hover:bg-[#4120a9] hover:text-white"
        >
          <Link to={"/design-studio"}>Try this feature</Link>
        </Button>
      </div>
    </div>
  );
}
