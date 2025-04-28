import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Label } from '@/components/ui/label';

import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from "@/lib/styles/buttons";
import axios from "axios";
import { message, Spin } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";


const verifyOtoInSchema = z.object({
  otp: z
    .string()
    .trim()
    .min(1, "OTP is required")
    .regex(/^\d{6}$/, "OTP code must be exactly 6 digits"),
});

type VerifyOtpFormData = z.infer<typeof verifyOtoInSchema>;

const verifyOtpTexts = {
  en: {
    verify: "Verify",
    resend_code: "Resend code",
    no_code: "No code?",
    need_help: "Need help? Contact us at",
    signin: "Sign In",
    here: "HERE",
  },
  fr: {
    verify: "Vérifier",
    resend_code: "Renvoyer le code",
    no_code: "Pas de code ?",
    need_help: "Besoin d'aide ? Contactez-nous à",
    signin: "Se connecter",
    here: "ICI",
  },
  es: {
    verify: "Verificar",
    resend_code: "Reenviar código",
    no_code: "¿No tienes código?",
    need_help: "¿Necesitas ayuda? Contáctanos en",
    signin: "Iniciar sesión",
    here: "AQUÍ",
  },
  ko: {
    verify: "확인",
    resend_code: "코드 재전송",
    no_code: "코드가 없나요?",
    need_help: "도움이 필요하신가요? 연락하세요:",
    signin: "로그인",
    here: "여기",
  },
};
export function VerifyOtpForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const user_id = Number(searchParams.get("user_id"));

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
    });
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtoInSchema),
  });

  const onSubmit = async (data: VerifyOtpFormData) => {
    setIsLoading(true);

    try {
      // const baseurl = import.meta.env.VITE_BASE_URL;

      // console.log("baseurl", baseurl);

      const payload = {
        otp: data.otp,
      };
      const response = await axios.post(
        `https://staging.styly.io/api/verify-otp/${user_id}/`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status === "success") {
        successToast("success", response.data.message);
        setIsLoading(false);
        // Save tokens to localStorage or state
        localStorage.setItem("accessToken", response.data.access);
        localStorage.setItem("refreshToken", response.data.refresh);

        setTimeout(() => {
          navigate("/design-studio");
        }, 500);
      }
    } catch (error: unknown) {
      let errorMessage = "Failed to Verify OTP. Please try again.";
      // Check if error is an AxiosError
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        // Handle general Error objects
        errorMessage = error.message || errorMessage;
      }
      errorToast("error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    loadingToast("loading", "resending...");
    try {
      // const baseurl = import.meta.env.VITE_BASE_URL;

      // console.log(baseurl);
      const response = await axios.post(
        `https://staging.styly.io/api/resend-otp/${user_id}/`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status === "success") {
        successToast("success", response.data.message);
      }
    } catch (error: unknown) {
      let errorMessage = "Failed to resend OTP. Please try again.";
      // Check if error is an AxiosError
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        // Handle general Error objects
        errorMessage = error.message || errorMessage;
      }
      errorToast("error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const language = useSelector((state: RootState) => state.languageState);

  return (
    <>
      {contextHolder}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          {/* otp field */}
          <div>
            {/* <Label htmlFor="email">OTP</Label> */}
            <Input
              id="otp"
              type="text"
              placeholder="Enter otp sent to your email"
              {...register("otp")}
              className={cn(styles.input, errors.otp && "border-red-500")}
            />
            {errors.otp && (
              <p className="mt-1 text-sm text-red-500">{errors.otp.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {/* verify otp in button */}
          <Button
            type="submit"
            disabled={isLoading}
            className={cn(
              gradientButtonStyles.base,
              gradientButtonStyles.primary,
              "w-full"
            )}
          >
            <span className="relative z-10">
              {isLoading ? (
                <Spin size="small" />
              ) : (
                verifyOtpTexts[language as Language].verify
              )}
            </span>
            <div className={shineEffect} />
            <div className={glowEffect} />
          </Button>

          {/* resend link */}
          <p className="text-center text-sm text-[#37255b]/70">

            {verifyOtpTexts[language as Language].no_code}{" "}
            <button
              type="button"
              onClick={() => handleResendOtp()}
              className="text-[#4120a9] hover:underline font-medium"
            >
              {verifyOtpTexts[language as Language].resend_code}
            </button>
          </p>

          {/* contact us link */}
          <p className="text-center text-sm text-[#37255b]/70">

            {verifyOtpTexts[language as Language].need_help}{" "}

            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-[#4120a9] hover:underline font-medium"
            >
              {verifyOtpTexts[language as Language].here}
            </button>
          </p>
          {/* Sign in link */}
          <p className="text-center text-sm text-[#37255b]/70">
            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="text-[#4120a9] hover:underline font-medium"
            >
              {verifyOtpTexts[language as Language].signin}
            </button>
          </p>
        </div>
      </form>
    </>
  );
}
