import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { SurfaceLibraryHeader } from "@/components/surface-library/SurfaceLibraryHeader";
import { TabContainer } from "@/components/common/Tabs";
import { TabContent } from "@/components/surface-library/TabContainer";
import { FilterOptions } from "@/components/surface-library/FilterOptions";
import { useSurfaceLibrary } from "@/hooks/useSurfaceLibrary";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { surfaceLibraryCategories } from "@/components/surface-library/constants";
import { PricingFooter } from "@/components/pricing/PricingFooter";

export function SurfaceLibraryPage() {
  const { filters, setFilters, activeCategory, setActiveCategory, libraries } =
    useSurfaceLibrary();

  return (
    <div className="min-h-screen bg-[#ffffff]">
      <MobileHeader />
      <Header className="hidden md:flex" />

      <main className="pt-4 md:pt-20  px-4 md:px-8 pb-8">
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
                  <span>Surface Library</span>
                </>
              ),
            },
          ]}
        />
        <div className="max-w-7xl mx-auto space-y-8">
          <SurfaceLibraryHeader />

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-64 space-y-6">
              <FilterOptions filters={filters} onChange={setFilters} />
            </div>

            <div className="flex-1 space-y-6">
              <TabContainer
                activeCategory={activeCategory}
                onChange={setActiveCategory}
                categories={surfaceLibraryCategories}
              />
              <TabContent libraries={libraries} />
            </div>
          </div>
        </div>
      </main>
      <PricingFooter />
    </div>
  );
}
