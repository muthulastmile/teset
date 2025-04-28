import { useState } from "react";
import { CreditSlider } from "../slider/CreditSlider";
import { BasePricingCard } from "./BasePricingCard";
import { PopularBadge } from "../badges/PopularBadge";
import { CardButton } from "../card/CardButton";
import { creditTiers } from "../slider/constants";
// import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { message } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

export function PayAsYouGoPlan({ isSmall }: { isSmall?: boolean }) {
  const [selectedCredit, setSelectedCredit] = useState(creditTiers[0]);
  const [loading, setLoading] = useState(false);
  // const navigate = useNavigate();
  const language = useSelector((state: RootState) => state.languageState);

  const [messageApi, contextHolder] = message.useMessage();

  const successToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const errorToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const planTranslated = {
    en: {
      id: "pay-as-you-go",
      name: "Pay-as-you-go",
      description: "",
      features: [
        {
          text: `${selectedCredit.credits} Credits`,
          highlight: `€${selectedCredit.pricePerCredit}/Credit`,
        },
        "4K upscaling",
        "Generation history",
        "No watermark",
        "Commercial Use",
        "Cancel Anytime",
      ],
      buttonText: "Get Started",
    },
    fr: {
      id: "pay-as-you-go",
      name: "Paiement à l'utilisation",
      description: "",
      features: [
        {
          text: `${selectedCredit.credits} Crédits`,
          highlight: `€${selectedCredit.pricePerCredit}/Crédit`,
        },
        "Mise à l'échelle 4K",
        "Historique des générations",
        "Sans filigrane",
        "Utilisation commerciale",
        "Annulez à tout moment",
      ],
      buttonText: "Commencer",
    },
    es: {
      id: "pay-as-you-go",
      name: "Pago por uso",
      description: "",
      features: [
        {
          text: `${selectedCredit.credits} Créditos`,
          highlight: `€${selectedCredit.pricePerCredit}/Crédito`,
        },
        "Escalado 4K",
        "Historial de generación",
        "Sin marca de agua",
        "Uso comercial",
        "Cancela en cualquier momento",
      ],
      buttonText: "Empezar",
    },
    ko: {
      id: "pay-as-you-go",
      name: "사용량 기준 결제",
      description: "",
      features: [
        {
          text: `${selectedCredit.credits} 크레딧`,
          highlight: `€${selectedCredit.pricePerCredit}/크레딧`,
        },
        "4K 업스케일링",
        "생성 기록",
        "워터마크 없음",
        "상업적 사용",
        "언제든지 취소 가능",
      ],
      buttonText: "시작하기",
    },
  };

  // const plan = {
  //   id: "pay-as-you-go",
  //   name: "Pay-as-you-go",
  //   description: "",
  //   features: [
  //     {
  //       text: `${selectedCredit.credits} Credits`,
  //       highlight: `€${selectedCredit.pricePerCredit}/Credit`,
  //     },
  //     "4K upscaling",
  //     "Generation history",
  //     "No watermark",
  //     "Commercial Use",
  //     "Cancel Anytime",
  //   ],
  //   buttonText: "Get Started",
  // };

  const onSubmit = async () => {
    setLoading(true);
    try {
      const planName = `topup${selectedCredit.credits}`;

      const token = localStorage.getItem("accessToken");

      const response = await axios.post(
        `https://staging.styly.io/api/select_subscription_plan/${planName}/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        successToast("success", "");
        setLoading(false);
        const session_url = response.data.session_url;

        setTimeout(() => {
          window.open(session_url, "_blank");
        }, 500);
      }
    } catch (error: unknown) {
      let errorMessage = "Please try again.";
      // Check if error is an AxiosError
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }

      errorToast("error", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      <BasePricingCard
        isSmall={isSmall}
        plan={planTranslated[language as Language]}
        headerContent={
          <div className={`text-center h-[180px] flex flex-col`}>
            <CreditSlider
              onValueChange={setSelectedCredit}
              className={`${isSmall ? "mt-2" : "mt-4"}`}
              isSmall={isSmall}
            />
          </div>
        }
        badge={<PopularBadge />}
        button={
          <CardButton
            text={planTranslated[language as Language].buttonText}
            loading={loading}
            onClick={onSubmit}
            className="bg-[#4120a9] hover:bg-[#37255b] text-white transition-all duration-300 hover:scale-[1.02]"
          />
        }
      />
    </>
  );
}
