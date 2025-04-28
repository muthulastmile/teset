import { cn } from "@/lib/utils";
import { typography } from "@/lib/constants/typography";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const pricingHeader = {
  en: {
    title: "Simple, transparent pricing",
    content:
      "Choose the perfect plan for your needs. All plans include access to our core features.",
  },
  fr: {
    title: "Tarification simple et transparente",
    content:
      "Choisissez le plan parfait pour vos besoins. Tous les plans incluent l'accès à nos fonctionnalités principales.",
  },
  es: {
    title: "Precios simples y transparentes",
    content:
      "Elige el plan perfecto para tus necesidades. Todos los planes incluyen acceso a nuestras funciones principales.",
  },
  ko: {
    title: "간단하고 투명한 가격",
    content:
      "필요에 맞는 완벽한 요금제를 선택하세요. 모든 요금제는 핵심 기능에 대한 액세스를 포함합니다.",
  },
};

export function PricingHeader() {
  const langauage = useSelector((state: RootState) => state.languageState);
  return (
    <div className="text-center mb-12">
      <h1 className={cn(typography.heading.primary, "mb-4")}>
        {pricingHeader[langauage as Language].title}
      </h1>
      <p className={cn(typography.body.large, "max-w-2xl mx-auto")}>
        {pricingHeader[langauage as Language].content}
      </p>
    </div>
  );
}
