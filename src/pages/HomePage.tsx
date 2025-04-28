import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { ServiceCard } from "@/components/services/ServiceCard";
// import { Footer } from "@/components/layout/footer/Footer";
import { services } from "@/data/services";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";
import { PricingFooter } from "@/components/pricing/PricingFooter";
// import PrivateRouteLayout from '@/components/auth/PrivateRouteLayout';

export function HomePage() {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <div className="min-h-screen bg-[#ffffff] flex flex-col">
      <MobileHeader />
      <Header className="hidden md:flex" onMenuClick={() => {}} />

      <main className="pt-24 px-4 md:px-8 pb-8 flex-grow">
        <div className="max-w-7xl mx-auto">
          <WelcomeSection />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services[language as Language].map((service, indx) => (
              <ServiceCard
                key={service.id}
                service={{ ...service, image: services.en[indx].image }}
              />
            ))}
          </div>
        </div>
      </main>

      {/* <Footer /> */}
      <PricingFooter />
    </div>
  );
}
