import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { ProductLibraryHeader } from "@/components/product-library/ProductLibraryHeader";
import { TabContainer } from "@/components/common/Tabs";
import { TabContent } from "@/components/surface-library/TabContainer";
import { FilterOptions } from "@/components/product-library/FilterOptions";
import { useProductLibrary } from "@/hooks/useProductLibrary";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { productLibraryCategories } from "@/components/product-library/constants";
import { PricingFooter } from "@/components/pricing/PricingFooter";

export function ProductLibraryPage() {
  const { filters, setFilters, activeCategory, setActiveCategory, products } =
    useProductLibrary();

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
                  <span>Product Library</span>
                </>
              ),
            },
          ]}
        />
        <div className="max-w-7xl mx-auto space-y-8">
          <ProductLibraryHeader />

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-64 space-y-6">
              <FilterOptions filters={filters} onChange={setFilters} />
            </div>

            <div className="flex-1 space-y-6">
              <TabContainer
                activeCategory={activeCategory}
                onChange={setActiveCategory}
                categories={productLibraryCategories}
              />
              <TabContent libraries={products} />
            </div>
          </div>
        </div>
      </main>
      <PricingFooter />
    </div>
  );
}
