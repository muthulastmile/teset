import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHeader } from "@/components/gallery/GalleryHeader";
import PrivateRouteLayout from "@/components/auth/PrivateRouteLayout";
import { Breadcrumb } from "antd";
import { Link } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";
import { PricingFooter } from "@/components/pricing/PricingFooter";

export function GalleryPage() {
  return (
    <PrivateRouteLayout>
      <div className="min-h-[90vh] bg-[#ffffff]">
        <MobileHeader />
        <Header className="hidden md:flex" onMenuClick={() => {}} />

        <main className="pt-4 md:pt-20 px-4 md:px-8 pb-8">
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
                    <span>Gallery</span>
                  </>
                ),
              },
            ]}
          />
          <div className="max-w-7xl mx-auto">
            <GalleryHeader />
            <GalleryGrid />
          </div>
        </main>
      </div>
      <PricingFooter />
    </PrivateRouteLayout>
  );
}
