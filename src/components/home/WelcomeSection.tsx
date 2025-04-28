import { useUser } from "@/hooks/useUser";
import { cn } from "@/lib/utils";
import { typography } from "@/lib/constants/typography";
import { AnimatedText } from "./AnimatedText";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { homepageHeader } from "@/data/homepage";
import { Language } from "@/store/languageSlice";

export function WelcomeSection() {
  const { isLoading } = useUser();

  const { username } = useSelector((state: RootState) => state.userState);
  const tocken = localStorage.getItem("accessToken");
  const language = useSelector((state: RootState) => state.languageState);

  if (isLoading) {
    return (
      <div className="mb-8 animate-pulse">
        <div className="h-8 w-64 bg-[#d6d8ff]/20 rounded" />
      </div>
    );
  }

  return (
    <div className="mb-12 text-center">
      <div className="mb-2 text-[#4120a9]/70">
        {tocken && (
          <AnimatedText text={`Welcome back, ${username ? username : ""}`} />
        )}
      </div>
      <h1 className={cn(typography.heading.primary, "mb-4")}>
        <AnimatedText text={homepageHeader.header[language as Language]} />
      </h1>
      <p className={cn(typography.body.large, "max-w-2xl mx-auto")}>
        {homepageHeader.content[language as Language]}
      </p>
    </div>
  );
}
