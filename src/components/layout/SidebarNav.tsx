import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navigationItems } from "@/lib/constants/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

interface SidebarNavProps {
  isCollapsed: boolean;
}

export function SidebarNav({ isCollapsed }: SidebarNavProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const language = useSelector((state: RootState) => state.languageState);

  const getIsActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="flex-1 p-2">
      {navigationItems.map((item) => {
        const isActive = getIsActive(item.path);

        return (
          <Button
            key={item.label[language as Language]}
            variant="ghost"
            className={cn(
              "w-full justify-start gap-2 mb-1 text-[#d6d8ff]/80 hover:text-white hover:bg-[#37255b]",
              isActive && "bg-[#37255b] text-white",
              isCollapsed && "px-2 justify-center"
            )}
            title={isCollapsed ? item.label[language as Language] : undefined}
            onClick={() => navigate(item.path)}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && item.label[language as Language]}
          </Button>
        );
      })}
    </nav>
  );
}
