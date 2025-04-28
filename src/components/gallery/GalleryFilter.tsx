import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const categories = {
  en: [
    "All",
    "text2image",
    "redecoration",
    "home-staging",
    "sketch-ai",
    "furniture-staging",
    "wall-ai",
  ],
  fr: [
    "Tout",
    "text2image",
    "redécoration",
    "mise en scène de maison",
    "sketch-ai",
    "mise en scène de mobilier",
    "mur-ai",
  ],
  es: [
    "Todo",
    "text2image",
    "redecoración",
    "escenificación de hogar",
    "sketch-ai",
    "escenificación de muebles",
    "pared-ai",
  ],
  ko: [
    "전체",
    "text2image",
    "재장식",
    "홈 스테이징",
    "sketch-ai",
    "가구 연출",
    "벽-ai",
  ],
};
interface GalleryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export function GalleryFilter({
  selectedCategory,
  onCategoryChange,
}: GalleryFilterProps) {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <div className="flex flex-wrap gap-2 w-full justify-center">
      {categories[language as Language].map((category, index) => (
        <Button
          key={category}
          variant="ghost"
          onClick={() =>
            onCategoryChange(
              categories.en[index] === "All" ? null : categories.en[index]
            )
          }
          className={cn(
            styles.buttonBase,
            "border-[#d6d8ff]",
            (categories.en[index] === "All" && !selectedCategory) ||
              categories.en[index] === selectedCategory
              ? "bg-[#4120a9] text-white hover:bg-[#37255b]"
              : "hover:bg-[#d6d8ff]/10"
          )}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}
