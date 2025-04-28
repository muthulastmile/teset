import { PricingButton } from "@/components/pricing/buttons/PricingButton";
import CreditWrapper from "./CreditWrapper";
import HelpWrapper from "./HelpWrapper";
import styles from "./navbar.module.css";
import ProfileWrapper from "./ProfileWrapper";
import ShareWrapper from "./ShareWrapper";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const upgradeText = {
  en: {
    text: "Upgrade",
  },
  fr: {
    text: "Mettre à niveau",
  },
  es: {
    text: "Actualizar",
  },
  ko: {
    text: "업그레이드",
  },
};

const GeneratorNavItems = () => {
  const navigate = useNavigate();
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <ul className={`${styles.nav_items} gap-x-6 md:gap-x-8`}>
      <CreditWrapper />
      <HelpWrapper />
      <ShareWrapper />
      <ProfileWrapper />
      <PricingButton
        text={upgradeText[language as Language].text}
        onClick={() => navigate("/pricing")}
        className="rounded-lg text-xs p-2 md:text-sm md:py-2 md:px-4 hidden sm:block"
      />
    </ul>
  );
};

export default GeneratorNavItems;
