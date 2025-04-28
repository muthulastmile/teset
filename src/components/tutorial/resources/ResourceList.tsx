import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TutorialResource } from '@/types/tutorial';
import { formatFileSize } from '@/lib/utils/format';

interface ResourceListProps {
  resources: TutorialResource[];
}

export function ResourceList({ resources }: ResourceListProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[#37255b]">Resources</h3>
      <div className="space-y-2">
        {resources.map((resource) => (
          <div 
            key={resource.id}
            className="flex items-center justify-between p-3 bg-white border border-[#d6d8ff] rounded-lg"
          >
            <div>
              <h4 className="font-medium text-[#37255b]">{resource.title}</h4>
              <p className="text-sm text-[#37255b]/60">
                {formatFileSize(resource.size)}
              </p>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="text-[#4120a9] hover:text-[#37255b] hover:bg-[#d6d8ff]/10"
              onClick={() => window.open(resource.url, '_blank')}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}