import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import LanguageSelector from "@/components/LanguageSelector";

export function Logo() {
  return (
    <div className="flex items-center gap-1 justify-center w-full">
      <LanguageSelector />
      <Link to={"/"} className="flex items-center gap-2 group cursor-pointer">
        <div
          className={cn(
            "relative",
            "flex items-center justify-center",
            "w-7 h-7",
            "bg-[#4120a9] rounded-lg",
            "shadow-lg shadow-[#4120a9]/10",
            "transition-transform duration-300",
            "group-hover:scale-105",
            "overflow-hidden"
          )}
        >
          <Layers
            className={cn(
              "h-4 w-4",
              "text-white",
              "transition-transform duration-300",
              "group-hover:rotate-12"
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
        </div>
        <span className="text-[#4120a9] font-semibold text-xs md:text-md">
          STYLY IO
        </span>
      </Link>
    </div>
  );
}
