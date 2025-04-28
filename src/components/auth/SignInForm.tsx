import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Label } from '@/components/ui/label';
import {
  GoogleOAuthProvider,
  GoogleLogin,
  CredentialResponse,
} from "@react-oauth/google";

import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from "@/lib/styles/buttons";
import axios from "axios";
import { Checkbox, message, Spin } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { Label } from "@radix-ui/react-label";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const signInSchema = z.object({
  username: z.string().min(4, "username must be at least 4 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  rememberMe: z.boolean().optional(),
});

type SignInFormData = z.infer<typeof signInSchema>;

const signInFormTranslationTexts = {
  en: {
    username: "Username",
    password: "Password",
    forgot_password: "Forgot password?",
    remember_me: "Remember me",
    no_account: "Don't have an account?",
    sign_up: "Sign up",
    signin: "Sign In",
  },
  fr: {
    username: "Nom d'utilisateur",
    password: "Mot de passe",
    forgot_password: "Mot de passe oublié ?",
    remember_me: "Se souvenir de moi",
    no_account: "Vous n'avez pas de compte ?",
    sign_up: "S'inscrire",
    signin: "Se connecter",
  },
  es: {
    username: "Nombre de usuario",
    password: "Contraseña",
    forgot_password: "¿Olvidaste tu contraseña?",
    remember_me: "Recuérdame",
    no_account: "¿No tienes una cuenta?",
    sign_up: "Regístrate",
    signin: "Iniciar sesión",
  },
  ko: {
    username: "사용자 이름",
    password: "비밀번호",
    forgot_password: "비밀번호를 잊으셨나요?",
    remember_me: "기억하기",
    no_account: "계정이 없으신가요?",
    sign_up: "가입하기",
    signin: "로그인",
  },
};

export function SignInForm() {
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
    resolver: zodResolver(signInSchema),
  });

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse
  ) => {
    try {
      const { credential } = credentialResponse;
      if (!credential) {
        throw new Error("No credential found");
      }
      // const baseurl = import.meta.env.VITE_BASE_URL;
      const payload = {
        id_token: credential,
      };

      const response = await axios.post(
        `https://staging.styly.io/api/google-login/`,
        payload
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
    }
  };

  const handleGoogleFailure = () => {
    errorToast("error", "Google sign-in failed.");
  };

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);

    try {
      // const baseurl = import.meta.env.VITE_BASE_URL;
      // console.log("baseurl", baseurl);
      const payload = {
        username: data.username,
        password: data.password,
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
            <Label htmlFor="username">
              {signInFormTranslationTexts[language as Language].username}
            </Label>
            <Input
              id="username"
              type="username"
              {...register("username")}
              className={cn(
                "!text-lg",
                styles.input,
                errors.username && "border-red-500"
              )}
            />
            {errors.username && (
              <p className="mt-1 text-sm text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password field */}
          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="password">
                {signInFormTranslationTexts[language as Language].password}
              </Label>
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-sm text-[#4120a9] hover:underline"
              >
                {
                  signInFormTranslationTexts[language as Language]
                    .forgot_password
                }
              </button>
            </div>
            <Input
              id="password"
              type="password"
              style={{ fontSize: "24px !important" }}
              {...register("password")}
              className={cn(
                "!text-lg",
                styles.input,
                errors.password && "border-red-500"
              )}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember me checkbox */}
          <div className="flex items-center space-x-2">
            <Checkbox id="rememberMe" {...register("rememberMe")} />
            <Label htmlFor="rememberMe" className="text-sm cursor-pointer">
              {signInFormTranslationTexts[language as Language].remember_me}
            </Label>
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
                signInFormTranslationTexts[language as Language].signin
              )}
            </span>
            <div className={shineEffect} />
            <div className={glowEffect} />
          </Button>

          {/* Google sign in button */}
          <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
            <div className=" border-[#d6d8ff] flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleFailure}
              />
            </div>
          </GoogleOAuthProvider>

          {/* Sign up link */}
          <p className="text-center text-sm text-[#37255b]/70">
            {signInFormTranslationTexts[language as Language].no_account}{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-[#4120a9] hover:underline font-medium"
            >
              {signInFormTranslationTexts[language as Language].sign_up}
            </button>
          </p>
        </div>
      </form>
    </>
  );
}
