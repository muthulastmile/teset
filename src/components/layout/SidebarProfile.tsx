import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";
import { useNavigate } from "react-router-dom";

interface SidebarProfileProps {
  isCollapsed: boolean;
}

export function SidebarProfile({ isCollapsed }: SidebarProfileProps) {
  const navigate = useNavigate();
  if (isCollapsed) {
    return (
      <div className="flex justify-center">
        <div className="w-8 h-8 rounded-full bg-[#d6d8ff] flex items-center justify-center">
          <span className="text-[#4120a9] font-semibold">D</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-xl font-semibold text-white">Doudu</h2>
      <p className="text-sm text-[#d6d8ff]/80">mailtoduhan@gmail.com</p>
      <Button
        variant="secondary"
        className={cn("w-full mt-4", styles.buttonBase)}
        onClick={() => navigate("/pricing")}
      >
        Upgrade to PRO
      </Button>
    </>
  );
}
