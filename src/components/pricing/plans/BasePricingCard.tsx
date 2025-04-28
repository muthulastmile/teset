import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { type PricingPlan } from "@/types/pricing";

interface BasePricingCardProps {
  plan: PricingPlan;
  isRecommended?: boolean;
  headerContent: ReactNode;
  badge?: ReactNode;
  button?: ReactNode;
  isSmall?: boolean;
}

export function BasePricingCard({
  plan,
  isRecommended,
  headerContent,
  badge,
  button,
  isSmall,
}: BasePricingCardProps) {
  return (
    <div
      className={cn(
        "relative bg-white rounded-xl border border-[#d6d8ff]",
        "flex flex-col h-full max-w-[450px] self-center",
        "transition-all duration-300",
        "hover:shadow-xl hover:shadow-[#4120a9]/5",
        "group",
        `${isSmall ? "mb-2" : ""}`,
        isRecommended && "ring-2 ring-[#FF8138]"
      )}
    >
      {badge}

      <div className="p-6 pb-4">
        <div className="text-center h-[180px] flex flex-col">
          <h3
            className={`${
              isSmall ? "text-lg" : "text-xl"
            } font-semibold text-[#37255b] ${isSmall ? "mb-[2px]" : " mb-2"}`}
          >
            {plan.name}
          </h3>
          {headerContent}
        </div>

        <p
          className={`text-[#37255b]/70 ${
            isSmall ? "text-xs" : "text-sm"
          } text-center ${isSmall ? "min-h-[30px]" : "min-h-[40px]"}`}
        >
          {plan.description}
        </p>
      </div>

      <div className="px-6 flex-grow">
        <div className={`${isSmall ? "space-y-2" : "space-y-4"}`}>
          {plan.features.map((feature, index) => (
            <div
              key={index}
              className={`flex items-start ${isSmall ? "gap-2" : "gap-3"}`}
            >
              <div className="mt-0.5">
                <div className="w-4 h-4 rounded-full bg-[#4120a9]/10 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-[#4120a9]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <span
                className={`${
                  isSmall ? "text-xs" : "text-sm"
                } leading-relaxed text-[#37255b]/80`}
              >
                {typeof feature === "string" ? feature : feature.text}
                {typeof feature !== "string" && feature.highlight && (
                  <span className="ml-1.5 text-[#FF8138] font-medium">
                    ({feature.highlight})
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${isSmall ? "px-6 py-2" : "p-6"} mt-auto`}>{button}</div>
    </div>
  );
}
