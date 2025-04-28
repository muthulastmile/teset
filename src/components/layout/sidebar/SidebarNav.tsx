import { useLocation, useNavigate } from "react-router-dom";
import { navigationItems } from "@/lib/constants/navigation";
import { NavItem } from "./NavItem";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";
// import { contentStyles } from './styles';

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
    <nav>
      {navigationItems.map((item) => (
        <NavItem
          key={item.path}
          icon={item.icon}
          label={item.label[language as Language]}
          isActive={getIsActive(item.path)}
          isCollapsed={isCollapsed}
          onClick={() => navigate(item.path)}
        />
      ))}
    </nav>
  );
}
