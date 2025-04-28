import { useNavigate } from "react-router-dom";
import { Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  glowEffect,
  gradientButtonStyles,
  shineEffect,
} from "@/lib/styles/buttons";
import { Button } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

interface FooterSectionProps {
  isCollapsed: boolean;
}

export const logoutText = {
  en: "Log Out",
  fr: "Déconnexion",
  es: "Cerrar sesión",
  ko: "로그아웃",
};

export const settingsText = {
  en: "Settings",
  fr: "Paramètres",
  es: "Configuración",
  ko: "설정",
};

export const signinText = {
  en: "Sign In",
  fr: "Se connecter",
  es: "Iniciar sesión",
  ko: "로그인",
};

export function FooterSection({ isCollapsed }: FooterSectionProps) {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const language = useSelector((state: RootState) => state.languageState);

  return (
    <div className="mt-auto space-y-2 px-3 py-4 border-t border-white/10">
      <button
        className={cn(
          "w-full flex items-center gap-3",
          "px-3 py-2 rounded-md",
          "text-white/70 hover:text-white",
          "hover:bg-white/10 transition-colors",
          isCollapsed && "justify-center"
        )}
        onClick={() => navigate("/settings")}
      >
        <Settings className="w-[18px] h-[18px] flex-shrink-0" />
        {!isCollapsed && settingsText[language as Language]}
      </button>
      {token ? (
        <button
          className={cn(
            "!w-full flex items-center gap-3",
            "px-3 py-2 rounded-md",
            "text-white/70 hover:text-white",
            "hover:bg-white/10 transition-colors self-center",
            isCollapsed && "justify-center"
          )}
          onClick={() => {
            if (token) {
              localStorage.removeItem("accessToken");
              localStorage.removeItem("refreshToken");
              setTimeout(() => {
                localStorage.removeItem("firstTime");
                navigate("/signin");
              }, 600);
            }
          }}
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" />

          {!isCollapsed && logoutText[language as Language]}
        </button>
      ) : (
        <Button
          className={cn(
            gradientButtonStyles.base,
            gradientButtonStyles.primary,
            "px-4 h-9 rounded-lg w-full"
          )}
          onClick={() => navigate("/signin")}
        >
          <span className="relative z-10">
            {signinText[language as Language]}
          </span>
          <div className={shineEffect} />
          <div className={glowEffect} />
        </Button>
      )}
    </div>
  );
}
