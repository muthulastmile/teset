import { tutorialHeader } from "@/data/tutorial";
import { typography } from "@/lib/constants/typography";
import { cn } from "@/lib/utils";
import { Language } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

export function TutorialHeader() {
  const language = useSelector(
    (state: RootState) => state.languageState as Language
  );
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h1 className={cn(typography.heading.primary, "mb-4")}>
        {tutorialHeader[language as Language].title}
      </h1>
      <p className={typography.body.large}>
        {tutorialHeader[language as Language].content}
      </p>
    </div>
  );
}
