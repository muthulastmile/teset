import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FeatureList } from "../features/FeatureList";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const stylyStudio = {
  en: {
    title: "Styly Studio",
    subHeader: "Beyond Design",
    price: "From €1000",
    content: "Custom pricing for enterprise needs",
    content2: "Shape the future of design. Limitless possibilities.",
    linkText: "Contact Sales",
    features: [
      "Real Interior Designer",
      "Exclusive Updates",
      "Customizable AI Models",
      "Enterprise Support",
      "1000+ Credits",
      "Feature Development",
    ],
  },
  fr: {
    title: "Styly Studio",
    subHeader: "Au-delà du design",
    price: "À partir de 1000 €",
    content: "Tarification personnalisée pour les besoins des entreprises",
    content2: "Façonnez l'avenir du design. Possibilités illimitées.",
    linkText: "Contacter les ventes",
    features: [
      "Véritable designer d'intérieur",
      "Mises à jour exclusives",
      "Modèles d'IA personnalisables",
      "Support entreprise",
      "1000+ Crédits",
      "Développement de fonctionnalités",
    ],
  },
  es: {
    title: "Styly Studio",
    subHeader: "Más allá del diseño",
    price: "Desde 1000 €",
    content: "Precios personalizados para necesidades empresariales",
    content2: "Da forma al futuro del diseño. Posibilidades ilimitadas.",
    linkText: "Contactar ventas",
    features: [
      "Diseñador de interiores real",
      "Actualizaciones exclusivas",
      "Modelos de IA personalizables",
      "Soporte empresarial",
      "1000+ Créditos",
      "Desarrollo de funciones",
    ],
  },
  ko: {
    title: "Styly Studio",
    subHeader: "디자인 그 이상",
    price: "€1000부터",
    content: "기업 맞춤형 가격",
    content2: "디자인의 미래를 형성하세요. 무한한 가능성.",
    linkText: "영업팀 문의",
    features: [
      "실제 인테리어 디자이너",
      "독점 업데이트",
      "맞춤형 AI 모델",
      "기업 지원",
      "1000+ 크레딧",
      "기능 개발",
    ],
  },
};

export function StudioPlan({ isSmall }: { isSmall?: boolean }) {
  const langauage = useSelector((state: RootState) => state.languageState);

  return (
    <div
      className={cn(
        "relative bg-white rounded-xl border border-[#d6d8ff]",
        "flex flex-col h-full max-w-[450px]",
        "transition-all duration-300",
        "hover:shadow-xl hover:shadow-[#4120a9]/5",
        "group",
        `${isSmall ? "mb-2" : ""}`
        // `${isSmall ? 'w-[30.3%]' : 'w-auto'}`
      )}
    >
      <div className={`px-6 py-4 ${isSmall ? "pb-0" : "pb-4"}`}>
        <div className="text-center h-[180px] flex flex-col">
          <h3
            className={`${
              isSmall ? "text-lg mb-1" : "text-xl mb-2"
            } font-semibold text-[#37255b] `}
          >
            {stylyStudio[langauage as Language].title}
          </h3>
          <p className="text-lg text-[#FF8138] font-medium mb-2">
            {stylyStudio[langauage as Language].subHeader}
          </p>

          <div
            className={`${
              isSmall ? "mb-1" : "mb-4"
            } flex-grow flex flex-col items-center justify-center`}
          >
            <div className="flex items-center justify-center gap-1">
              <span
                className={`${
                  isSmall ? "text-lg" : "text-3xl"
                } font-bold text-[#4120a9]`}
              >
                {stylyStudio[langauage as Language].price}
              </span>
            </div>
            <p className="text-sm text-[#37255b]/60 mt-1">
              {stylyStudio[langauage as Language].content}
            </p>
            <div className="h-1 w-16 bg-[#FF8138]/20 rounded-full mx-auto mt-3" />
          </div>
        </div>

        <p
          className={`text-[#37255b]/70 ${
            isSmall ? "text-xs min-h-[30px]" : "text-sm min-h-[40px]"
          } text-center `}
        >
          {stylyStudio[langauage as Language].content2}
        </p>
      </div>

      <div className="px-6 flex-grow">
        <FeatureList
          features={stylyStudio[langauage as Language].features}
          isSmall={isSmall}
        />
      </div>

      <div className={`p-6 h-[58px] flex items-center`}>
        <Button
          className={cn(
            "w-full",
            "bg-[#4120a9] hover:bg-[#37255b]",
            "text-white",
            "transition-all duration-300",
            "hover:scale-[1.02]"
          )}
        >
          <a href="https://tally.so/r/w4LLXd" className="w-full">
            {stylyStudio[langauage as Language].linkText}
          </a>
        </Button>
      </div>
    </div>
  );
}
