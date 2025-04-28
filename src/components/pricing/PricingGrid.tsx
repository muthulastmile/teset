import { PayAsYouGoPlan } from "./plans/PayAsYouGoPlan";
import { DiscoveryPlan } from "./plans/DiscoveryPlan";
import { StudioPlan } from "./plans/StudioPlan";

export function PricingGrid() {
  return (
    <div className="grid md:grid-cols-3 gap-8 items-stretch justify-center">
      <PayAsYouGoPlan />
      <DiscoveryPlan />
      <StudioPlan />
    </div>
  );
}
