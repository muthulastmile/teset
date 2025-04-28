import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { typography } from "@/lib/constants/typography";
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from "@/lib/styles/buttons";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { message, Spin } from "antd";
import axios from "axios";
import { useState } from "react";
// import { updateUserState } from '@/store/userSlice';
import { NoticeType } from "antd/es/message/interface";
import { Language } from "@/store/languageSlice";

export function SubscriptionSection() {
  const { plan } = useSelector((state: RootState) => state.userState);
  const [isLoading, setIsLoading] = useState(false);
  // console.log('plan', plan);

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

  const loadingToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
      duration: 0,
    });
  };

  const handleCancelSubscription = async () => {
    setIsLoading(true);
    loadingToast("loading", "subscription cancelation..");
    try {
      // const baseUrl = import.meta.env.VITE_BASE_URL;
      const token = localStorage.getItem("accessToken");

      const response = await axios.post(
        `https://staging.styly.io/api/cancel_subscription_plan`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // console.log('response', response);
      messageApi.destroy();
      if (response.status === 200) {
        successToast("success", response.data.message);
      }
      setIsLoading(false);
    } catch (error: unknown) {
      // console.log("error0", error);
      setIsLoading(false);
      let errorMessage = "Failed to Cancel Subscription. Please try again.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.error || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }
      messageApi.destroy();
      errorToast("error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const subscriptionTranslatedText = {
    en: {
      header: {
        title: "Subscription Plan",
        content: "Manage your subscription and billing cycle",
      },
      features: [
        "Basic features included",
        "Limited storage space",
        "Community support",
      ],
      btnTexts: {
        upgrade: "Upgrade",
        cancel: "Cancel Subscription",
      },
    },
    fr: {
      header: {
        title: "Plan d'Abonnement",
        content: "Gérez votre abonnement et votre cycle de facturation",
      },
      features: [
        "Fonctionnalités de base incluses",
        "Espace de stockage limité",
        "Support communautaire",
      ],
      btnTexts: {
        upgrade: "Mettre à niveau",
        cancel: "Annuler l'abonnement",
      },
    },
    es: {
      header: {
        title: "Plan de Suscripción",
        content: "Gestiona tu suscripción y ciclo de facturación",
      },
      features: [
        "Funciones básicas incluidas",
        "Espacio de almacenamiento limitado",
        "Soporte comunitario",
      ],
      btnTexts: {
        upgrade: "Actualizar",
        cancel: "Cancelar suscripción",
      },
    },
    ko: {
      header: {
        title: "구독 계획",
        content: "구독 및 청구 주기를 관리하세요",
      },
      features: ["기본 기능 포함", "제한된 저장 공간", "커뮤니티 지원"],
      btnTexts: {
        upgrade: "업그레이드",
        cancel: "구독 취소",
      },
    },
  };
  const language = useSelector((state: RootState) => state.languageState);

  return (
    <section className="space-y-6">
      {contextHolder}
      <div>
        <h2 className={cn(typography.heading.secondary, "mb-1")}>
          {subscriptionTranslatedText[language as Language].header.title}
        </h2>
        <p className={typography.body.default}>
          {subscriptionTranslatedText[language as Language].header.content}
        </p>
      </div>

      <div className="bg-gradient-to-br from-[#4120a9] to-[#37255b] rounded-lg p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5" />
              <h3 className="text-lg font-semibold">
                {!plan ? <Spin size="small" /> : plan}
              </h3>
            </div>
            <ul className="space-y-2 text-white/80">
              {subscriptionTranslatedText[language as Language].features.map(
                (feature) => (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                    <span>{feature}</span>
                  </li>
                )
              )}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/pricing">
              <Button
                className={cn(
                  gradientButtonStyles.base,
                  gradientButtonStyles.primary
                )}
              >
                <span className="relative z-10">
                  {
                    subscriptionTranslatedText[language as Language].btnTexts
                      .upgrade
                  }
                </span>

                <div className={shineEffect} />
                <div className={glowEffect} />
              </Button>
            </Link>
            {plan !== "" && (
              <Button
                className={cn(
                  // gradientButtonStyles.base,
                  gradientButtonStyles.danger
                )}
                onClick={handleCancelSubscription}
              >
                <span className="relative z-10">
                  {isLoading ? (
                    <Spin size="small" />
                  ) : (
                    subscriptionTranslatedText[language as Language].btnTexts
                      .cancel
                  )}
                </span>

                <div className={shineEffect} />
                <div className={glowEffect} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
