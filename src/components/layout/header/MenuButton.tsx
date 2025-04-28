import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MenuButtonProps {
  onClick: () => void;
}

export function MenuButton({ onClick }: MenuButtonProps) {
  return (
    <Button 
      variant="ghost" 
      size="icon" 
      onClick={onClick}
      className="text-[#37255b] hover:text-[#4120a9] hover:bg-[#d6d8ff]/10"
    >
      <Menu className="h-5 w-5" />
    </Button>
  );
}