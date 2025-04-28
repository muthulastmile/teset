import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ProfileButton } from "@/components/profile/ProfileButton";
import { cn } from "@/lib/utils";
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from "@/lib/styles/buttons";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";
import { signinText } from "../sidebar/sections/FooterSection";

export const blogText = {
  en: "Blog",
  fr: "Blog",
  es: "Blog",
  ko: "블로그",
};

export function HeaderActions() {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const language = useSelector((state: RootState) => state.languageState);

  return (
    <div className="flex items-center gap-3">
      <Button
        className={cn(
          gradientButtonStyles.base,
          gradientButtonStyles.primary,
          "px-4 h-9 rounded-lg"
        )}
      >
        <a href="https://www.styly.io/blog" className="relative z-10 w-full">
          {blogText[language as Language]}
        </a>
        <div className={shineEffect} />
        <div className={glowEffect} />
      </Button>

      {!token ? (
        <Button
          className={cn(
            gradientButtonStyles.base,
            gradientButtonStyles.primary,
            "px-4 h-9 rounded-lg"
          )}
          onClick={() => navigate("/signin")}
        >
          <span className="relative z-10">
            {signinText[language as Language]}
          </span>
          <div className={shineEffect} />
          <div className={glowEffect} />
        </Button>
      ) : (
        <ProfileButton onProfileClick={() => navigate("/settings/profile")} />
      )}
    </div>
  );
}
