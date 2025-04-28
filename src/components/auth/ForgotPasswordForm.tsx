import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { Label } from "@radix-ui/react-label";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type SignInFormData = z.infer<typeof forgotPasswordSchema>;

const forgotPasswordFormTranslationTexts = {
  en: {
    email: "Email",
    send_reset_link: "Send Reset Link",
    forgot_password: "Forgot password?",
    need_help: "Need help? Contact us at",
    no_account: "Don't have an account?",
    sign_up: "Sign up",
  },
  fr: {
    email: "E-mail",
    send_reset_link: "Envoyer le lien de réinitialisation",
    forgot_password: "Mot de passe oublié ?",
    need_help: "Besoin d'aide ? Contactez-nous à",
    no_account: "Vous n'avez pas de compte ?",
    sign_up: "S'inscrire",
  },
  es: {
    email: "Correo electrónico",
    send_reset_link: "Enviar enlace de restablecimiento",
    forgot_password: "¿Olvidaste tu contraseña?",
    need_help: "¿Necesitas ayuda? Contáctanos en",
    no_account: "¿No tienes una cuenta?",
    sign_up: "Regístrate",
  },
  ko: {
    email: "이메일",
    send_reset_link: "재설정 링크 보내기",
    forgot_password: "비밀번호를 잊으셨나요?",
    need_help: "도움이 필요하신가요? 다음으로 문의하세요",
    no_account: "계정이 없으신가요?",
    sign_up: "가입하기",
  },
};
export function ForgotPasswordForm() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);

    try {
      // const baseurl = import.meta.env.VITE_BASE_URL;

      // console.log(baseurl);
      const payload = {
        email: data.email,
      };
      const response = await axios.post(
        `https://staging.styly.io/api/login/`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        successToast("success", response.data.message);
        setIsLoading(false);

        localStorage.setItem("accessToken", response.data.access);
        localStorage.setItem("refreshToken", response.data.refresh);

        setTimeout(() => {
          navigate("/");
        }, 700);
      } else {
        setIsLoading(false);
        throw new Error(response.data.message || "Sign In failed.");
      }
    } catch (error) {
      setIsLoading(false);

      if (axios.isAxiosError(error) && error.response?.data?.error) {
        const serverMessage = error.response.data.error;
        if (typeof serverMessage === "object") {
          Object.keys(serverMessage).forEach((field) => {
            if (serverMessage[field]?.length > 0) {
              errorToast("error", serverMessage[field][0]);
            }
          });
        } else if (typeof serverMessage === "string") {
          errorToast("error", serverMessage);
        }
      } else if (error instanceof Error) {
        errorToast("error", error.message || "Failed to create account.");
      }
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
            <Label htmlFor="email">
              {forgotPasswordFormTranslationTexts[language as Language].email}
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              className={cn(styles.input, errors.email && "border-red-500")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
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
                forgotPasswordFormTranslationTexts[language as Language]
                  .send_reset_link
              )}
            </span>
            <div className={shineEffect} />
            <div className={glowEffect} />
          </Button>

          {/* contact us link */}
          <p className="text-center text-sm text-[#37255b]/70">
            {forgotPasswordFormTranslationTexts[language as Language].need_help}{" "}
            <a
              href="mailto:contact@styly.io"
              className="text-[#4120a9] hover:underline font-medium"
            >
              [SUPPORT EMAIL]
            </a>
          </p>

          {/* Sign up link */}
          <p className="text-center text-sm text-[#37255b]/70">
            {
              forgotPasswordFormTranslationTexts[language as Language]
                .no_account
            }{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-[#4120a9] hover:underline font-medium"
            >
              {forgotPasswordFormTranslationTexts[language as Language].sign_up}
            </button>
          </p>
        </div>
      </form>
    </>
  );
}
