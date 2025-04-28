// import { cn } from '@/lib/utils';

import { Language } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

const pricingFooter = {
  en: {
    agree: "By continuing, I agree to Styly's",
    terms: "Terms and Conditions",
    privacy: "Privacy Policy",
  },
  fr: {
    agree: "En continuant, j'accepte les",
    terms: "Conditions générales",
    privacy: "Politique de confidentialité",
  },
  es: {
    agree: "Al continuar, acepto los",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
  },
  ko: {
    agree: "계속하면 Styly의",
    terms: "이용 약관",
    privacy: "개인정보 보호정책",
  },
};

export function PricingFooter() {
  const langauage = useSelector((state: RootState) => state.languageState);
  return (
    <div className="!m-6 text-center">
      <p className="text-sm text-[#37255b]/60 flex items-center gap-x-4 justify-center">
        {pricingFooter[langauage as Language].agree}{" "}
        <a
          href="https://www.styly.io/general-terms"
          className="text-[#4120a9] hover:underline"
        >
          {pricingFooter[langauage as Language].terms}
        </a>
        &{" "}
        <a
          href="https://www.styly.io/privacy-policy"
          className="text-[#4120a9] hover:underline"
        >
          {pricingFooter[langauage as Language].privacy}.
        </a>
      </p>
    </div>
  );
}
