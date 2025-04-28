import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { PricingHeader } from "@/components/pricing/PricingHeader";
import { PricingGrid } from "@/components/pricing/PricingGrid";
import { PricingFooter } from "@/components/pricing/PricingFooter";
import { PricingBackground } from "@/components/pricing/background/PricingBackground";
import PrivateRouteLayout from "@/components/auth/PrivateRouteLayout";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

export function PricingPage() {
  return (
    <PrivateRouteLayout>
      <div className="relative min-h-screen overflow-hidden">
        <PricingBackground />

        <MobileHeader />
        <Header className="hidden md:flex" onMenuClick={() => {}} />

        <main className="relative pt-4 md:pt-20 px-4 md:px-8 pb-16">
          <Breadcrumb
            items={[
              {
                title: (
                  <Link to={"/"}>
                    <HomeOutlined />
                  </Link>
                ),
              },
              {
                // href: '',
                title: (
                  <>
                    <span>Pricing</span>
                  </>
                ),
              },
            ]}
          />
          <div className="max-w-7xl mx-auto">
            <PricingHeader />
            <PricingGrid />
          </div>
        </main>
        <PricingFooter />
      </div>
    </PrivateRouteLayout>
  );
}
