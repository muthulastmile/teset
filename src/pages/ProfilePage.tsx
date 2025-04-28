import { ProfileForm } from "@/components/profile/ProfileForm";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SubscriptionSection } from "@/components/settings/subscription/SubscriptionSection";
// import { DangerZone } from '@/components/settings/danger/DangerZone';
import PrivateRouteLayout from "@/components/auth/PrivateRouteLayout";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { Header } from "@/components/layout/Header";
import { DangerZone } from "@/components/profile/sections/DangerZone";
import { Link } from "react-router-dom";
import { PricingFooter } from "@/components/pricing/PricingFooter";

export function ProfilePage() {
  return (
    <PrivateRouteLayout>
      <div className="max-w-4xl mx-auto px-4 py-8  mt-12">
        <MobileHeader />
        <Header className="hidden md:flex" onMenuClick={() => {}} />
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
                  <span>profile</span>
                </>
              ),
            },
          ]}
        />
        <div className="space-y-12">
          <ProfileHeader />

          <div>
            <ProfileForm />
          </div>

          <div className="h-px bg-[#d6d8ff]" />

          <SubscriptionSection />

          {/* <div className="h-px bg-[#d6d8ff]" /> */}

          <DangerZone />
        </div>
      </div>
      <PricingFooter />
    </PrivateRouteLayout>
  );
}
