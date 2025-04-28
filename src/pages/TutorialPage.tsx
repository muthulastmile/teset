import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { TutorialHeader } from "@/components/tutorial/TutorialHeader";
import { TutorialTabs } from "@/components/tutorial/TutorialTabs";
import { TutorialGrid } from "@/components/tutorial/TutorialGrid";
import { TutorialSearch } from "@/components/tutorial/TutorialSearch";
import { TutorialFilterPanel } from "@/components/tutorial/filters/TutorialFilterPanel";
import { useTutorials } from "@/hooks/useTutorials";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { PricingFooter } from "@/components/pricing/PricingFooter";

export function TutorialPage() {
  const {
    tutorials,
    isLoading,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
  } = useTutorials();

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
                  <span>Tutorials</span>
                </>
              ),
            },
          ]}
        />
        <div className="max-w-7xl mx-auto space-y-8">
          <TutorialHeader />

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-64 space-y-6">
              <TutorialSearch value={searchQuery} onChange={setSearchQuery} />
              <TutorialFilterPanel filters={filters} onChange={setFilters} />
            </div>

            <div className="flex-1 space-y-6">
              <TutorialTabs
                activeCategory={activeCategory}
                onChange={setActiveCategory}
              />
              <TutorialGrid tutorials={tutorials} isLoading={isLoading} />
            </div>
          </div>
        </div>
      </main>
      <PricingFooter />
    </div>
  );
}
