import { HoverTrigger } from "@/components/layout/sidebar/HoverTrigger";
import { SidebarContent } from "@/components/layout/sidebar/SidebarContent";
import { slidingSidebarStyles } from "@/components/layout/sidebar/styles";
import { useSidebarHover } from "@/hooks/useSidebarHover";
import { MenuOutlined } from "@ant-design/icons/lib/icons";
import { useRef } from "react";

const NavBarShowr = () => {
  const { isVisible, showSidebar, hideSidebar, isTouchDevice } =
    useSidebarHover();
  const sidebarRef = useRef<HTMLElement>(null);
  return (
    <div onClick={showSidebar} className="absolute top-0 left-0">
      <HoverTrigger onHover={showSidebar} isTouchDevice={isTouchDevice} />
      <div
        style={{ backgroundColor: "rgb(65 32 169 / var(--tw-bg-opacity))" }}
        className="p-2 opacity-90 text-white rounded-r-lg cursor-pointer"
        onClick={showSidebar}
      >
        <MenuOutlined />
      </div>
      <aside
        ref={sidebarRef}
        className={slidingSidebarStyles({ isVisible })}
        onMouseLeave={hideSidebar}
        role="navigation"
        aria-label="Main navigation"
        aria-hidden={!isVisible}
      >
        <SidebarContent />
      </aside>
    </div>
  );
};

export default NavBarShowr;
