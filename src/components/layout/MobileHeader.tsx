import { Logo } from "./header/Logo";
import NavBarShowr from "../designstudio/navbar/NavBarShowr";

export function MobileHeader() {
  return (
    <div className="h-16 flex items-center justify-between px-4 border-b border-[#d6d8ff] bg-white md:hidden">
      <NavBarShowr />
      <Logo />
      <div className="w-10" />
    </div>
  );
}
