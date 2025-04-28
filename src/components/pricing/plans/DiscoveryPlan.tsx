import { useState } from "react";
import { DISCOVERY_PLAN } from "@/lib/constants/pricing";
import { BasePricingCard } from "./BasePricingCard";
import { PriceDisplay } from "../display/PriceDisplay";
import { TrialBadge } from "../badges/TrialBadge";
import { PricingToggle } from "../toggle/PricingToggle";
import { CardButton } from "../card/CardButton";
import axios from "axios";
import { message } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { gradientButtonStyles } from "@/lib/styles/buttons";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

export function DiscoveryPlan({ isSmall }: { isSmall?: boolean }) {
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");
  const [loading, setLoading] = useState(false);
  const planDetails =
    period === "yearly" ? DISCOVERY_PLAN.yearly : DISCOVERY_PLAN.monthly;

  const langauage = useSelector((state: RootState) => state.languageState);

  // const plan = {
  //   id: 'discovery',
  //   name: 'Discovery',
  //   description: 'Best value! Unlimited creativity all month long.',
  //   features: [
  //     { text: '100 Credits', highlight: '€0.190/Credit' },
  //     '4K upscaling',
  //     'Generation history',
  //     'No watermark',
  //     'Commercial Use',
  //     'Cancel Anytime',
  //   ],
  //   buttonText: 'Start Free Trial',
  // };

  const planTranslated = {
    en: {
      id: "discovery",
      name: "Discovery",
      description: "Best value! Unlimited creativity all month long.",
      features: [
        { text: "100 Credits", highlight: "€0.190/Credit" },
        "4K upscaling",
        "Generation history",
        "No watermark",
        "Commercial Use",
        "Cancel Anytime",
      ],
      buttonText: "Start Free Trial",
    },
    fr: {
      id: "discovery",
      name: "Découverte",
      description:
        "Meilleure valeur ! Créativité illimitée tout au long du mois.",
      features: [
        { text: "100 Crédits", highlight: "€0.190/Crédit" },
        "Mise à l'échelle 4K",
        "Historique des générations",
        "Sans filigrane",
        "Utilisation commerciale",
        "Annulez à tout moment",
      ],
      buttonText: "Commencer l'essai gratuit",
    },
    es: {
      id: "discovery",
      name: "Descubrimiento",
      description: "¡Mejor valor! Creatividad ilimitada todo el mes.",
      features: [
        { text: "100 Créditos", highlight: "€0.190/Crédito" },
        "Escalado 4K",
        "Historial de generación",
        "Sin marca de agua",
        "Uso comercial",
        "Cancela en cualquier momento",
      ],
      buttonText: "Iniciar prueba gratuita",
    },
    ko: {
      id: "discovery",
      name: "디스커버리",
      description: "최고의 가치! 한 달 내내 무제한 창의성.",
      features: [
        { text: "100 크레딧", highlight: "€0.190/크레딧" },
        "4K 업스케일링",
        "생성 기록",
        "워터마크 없음",
        "상업적 사용",
        "언제든지 취소 가능",
      ],
      buttonText: "무료 체험 시작",
    },
  };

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

  const onSubmit = async () => {
    setLoading(true);
    try {
      // const baseurl = import.meta.env.VITE_BASE_URL;
      const planName = planDetails.planName;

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
        plan={planTranslated[langauage as Language]}
        isRecommended
        isSmall={isSmall}
        headerContent={
          <div className="space-y-4">
            <PricingToggle
              period={period}
              onPeriodChange={setPeriod}
              className="mx-auto"
            />
            <PriceDisplay
              price={planDetails.price}
              period={period}
              discount={period === "yearly" ? planDetails.savings : undefined}
              isSmall={isSmall}
            />
          </div>
        }
        badge={
          <TrialBadge
            text={period === "yearly" ? "SAVE 20%" : "START FREE TRIAL"}
          />
        }
        button={
          <CardButton
            text={planTranslated[langauage as Language].buttonText}
            isRecommended
            loading={loading}
            onClick={onSubmit}
            className={`${gradientButtonStyles.base} ${gradientButtonStyles.primary}`}
          />
        }
      />
    </>
  );
}
