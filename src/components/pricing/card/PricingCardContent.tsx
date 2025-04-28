import { PricingPlan } from "@/types/pricing";
import { FeatureList } from "../features/FeatureList";
import { PriceDisplay } from "./PriceDisplay";
import { CreditSlider } from "../slider/CreditSlider";

interface PricingCardContentProps {
  plan: PricingPlan;
  period: "monthly" | "yearly";
}

export function PricingCardContent({ plan, period }: PricingCardContentProps) {
  const price =
    period === "yearly" ? (plan.price ? plan.price * 10 : 19) : plan.price;
  const discount =
    period === "yearly"
      ? Math.round(
          (((plan.price ? plan.price * 12 : 19) - (price ? price : 10)) /
            (plan.price ? plan.price * 12 : 19)) *
            100
        )
      : 0;
  const isEnterprise = plan.id === "studio";

  return (
    <>
      <div className="p-6 pb-4">
        <div className="text-center h-[180px] flex flex-col">
          <h3 className="text-xl font-semibold text-[#37255b] mb-2">
            {plan.name}
          </h3>
          {plan.subheading && (
            <p className="text-lg text-[#FF8138] font-medium mb-2">
              {plan.subheading}
            </p>
          )}

          {plan.id === "pay-as-you-go" ? (
            <CreditSlider
              onValueChange={(credits) =>
                console.log("Selected credits:", credits)
              }
              className="mt-4"
            />
          ) : (
            <PriceDisplay
              price={price ? price : 19}
              period={period}
              discount={discount}
              isEnterprise={isEnterprise}
            />
          )}
        </div>

        <p className="text-[#37255b]/70 text-sm text-center min-h-[40px]">
          {plan.description}
        </p>
      </div>

      <div className="px-6 flex-grow">
        <FeatureList features={plan.features} />
      </div>
    </>
  );
}
