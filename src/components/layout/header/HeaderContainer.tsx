import { cn } from "@/lib/utils";
import { HeaderActions } from "./HeaderActions";
// import { Logo } from './Logo';

import NavBarShowr from "@/components/designstudio/navbar/NavBarShowr";

import { NavBarLogo } from "@/components/designstudio/navbar/NavBar";
// import { RootState } from "@/store/store";

interface HeaderContainerProps {
  className?: string;
}

export function HeaderContainer({ className }: HeaderContainerProps) {
  return (
    <header
      className={cn(
        "h-16 border-b border-[#d6d8ff] bg-white fixed top-0 right-0 left-0 z-10",
        "flex items-center justify-between px-4 md:px-6",
        className
      )}
    >
      <NavBarShowr />
      <NavBarLogo />

      <HeaderActions />
    </header>
  );
}
