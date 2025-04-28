import { surfaceLibraryTitle } from "@/data/surfaceLibrary";
import { typography } from "@/lib/constants/typography";
import { cn } from "@/lib/utils";
import { Language } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

export function SurfaceLibraryHeader() {
  const language = useSelector(
    (state: RootState) => state.languageState as Language
  );
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h1 className={cn(typography.heading.primary, "mb-4")}>
        {surfaceLibraryTitle[language as Language].title}
      </h1>
      <p className={typography.body.large}>
        {surfaceLibraryTitle[language as Language].content}
      </p>
    </div>
  );
}
