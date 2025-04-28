import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Input } from "antd";
import { Label } from "@/components/ui/label";
import { PasswordStrength } from "./PasswordStrength";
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
import {
  CredentialResponse,
  GoogleLogin,
  GoogleOAuthProvider,
} from "@react-oauth/google";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const signUpSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    username: z.string().min(4, "username must be at least 4 characters"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpFormData = z.infer<typeof signUpSchema>;

const signUpFormTranslationTexts = {
  en: {
    email: "Email",
    username: "Username",
    password: "Password",
    confirm_password: "Confirm Password",
    have_account: "Already have an account?",
    create: "Create account",
    signin: "Sign In",
  },
  fr: {
    email: "E-mail",
    username: "Nom d'utilisateur",
    password: "Mot de passe",
    confirm_password: "Confirmer le mot de passe",
    have_account: "Vous avez déjà un compte?",
    create: "Créer un compte",
    signin: "Se connecter",
  },
  es: {
    email: "Correo electrónico",
    username: "Nombre de usuario",
    password: "Contraseña",
    confirm_password: "Confirmar contraseña",
    have_account: "¿Ya tienes una cuenta?",
    create: "Crear cuenta",
    signin: "Iniciar sesión",
  },
  ko: {
    email: "이메일",
    username: "사용자 이름",
    password: "비밀번호",
    confirm_password: "비밀번호 확인",
    have_account: "이미 계정이 있으신가요?",
    create: "계정 만들기",
    signin: "로그인",
  },
};
export function SignUpForm() {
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
    watch,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const password = watch("password", "");

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);

    const payload = {
      username: data.username,
      email: data.email,
      password1: data.password,
      password2: data.confirmPassword,
    };

    try {
      const response = await axios.post(
        `https://staging.styly.io/api/register/`,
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
        setTimeout(() => {
          navigate(`/verify-otp?user_id=${response.data.user_id}`);
        }, 700);
      } else {
        setIsLoading(false);
        throw new Error(response.data.message || "Registration failed.");
      }
    } catch (error) {
      setIsLoading(false);

      if (axios.isAxiosError(error) && error.response?.data?.message) {
        const serverMessage = error.response.data.message;

        // Check if the message contains field-specific errors
        if (typeof serverMessage === "object") {
          Object.keys(serverMessage).forEach((field) => {
            if (serverMessage[field]?.length > 0) {
              errorToast("error", serverMessage[field][0]);
            }
          });
        } else if (typeof serverMessage === "string") {
          // If it's a general error message
          errorToast("error", serverMessage);
        }
      } else if (error instanceof Error) {
        errorToast("error", error.message || "Failed to create account.");
      }
    }
  };

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse
  ) => {
    try {
      const { credential } = credentialResponse;
      if (!credential) {
        throw new Error("No credential found");
      }
      // const baseurl = import.meta.env.VITE_BASE_URL;

      // console.log("baseurl", baseurl);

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

      if (axios.isAxiosError(error) && error.response?.data?.message) {
        const serverMessage = error.response.data.message;

        // Check if the message contains field-specific errors
        if (typeof serverMessage === "object") {
          Object.keys(serverMessage).forEach((field) => {
            if (serverMessage[field]?.length > 0) {
              errorToast("error", serverMessage[field][0]);
            }
          });
        } else if (typeof serverMessage === "string") {
          // If it's a general error message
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

  const language = useSelector((state: RootState) => state.languageState);

  return (
    <>
      {contextHolder}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          {/* Email field */}
          <div>
            <Label htmlFor="email">
              {signUpFormTranslationTexts[language as Language].email}
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              className={cn(
                "!text-lg",
                styles.input,
                errors.email && "border-red-500"
              )}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* username field */}
          <div>
            <Label htmlFor="username">
              {signUpFormTranslationTexts[language as Language].username}
            </Label>
            <Input
              id="username"
              type="text"
              {...register("username")}
              className={cn(
                "!text-lg",
                styles.input,
                errors.email && "border-red-500"
              )}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password field */}
          <div>
            <Label htmlFor="password">
              {signUpFormTranslationTexts[language as Language].password}
            </Label>
            <Input
              id="password"
              type="password"
              {...register("password")}
              className={cn(
                "!text-lg",
                styles.input,
                errors.password && "border-red-500"
              )}
            />
            {password && <PasswordStrength password={password} />}
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password field */}
          <div>
            <Label htmlFor="confirmPassword">
              {
                signUpFormTranslationTexts[language as Language]
                  .confirm_password
              }
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              {...register("confirmPassword")}
              className={cn(
                "!text-lg",
                styles.input,
                errors.confirmPassword && "border-red-500"
              )}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {/* Sign up button */}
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
                signUpFormTranslationTexts[language as Language].create
              )}
            </span>
            <div className={shineEffect} />
            <div className={glowEffect} />
          </Button>

          {/* Google sign up button */}
          <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
            <div className=" border-[#d6d8ff] flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleFailure}
              />
            </div>
          </GoogleOAuthProvider>

          {/* Sign in link */}
          <p className="text-center text-sm text-[#37255b]/70">
            {signUpFormTranslationTexts[language as Language].have_account}{" "}
            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="text-[#4120a9] hover:underline font-medium"
            >
              {signUpFormTranslationTexts[language as Language].signin}
            </button>
          </p>
        </div>
      </form>
    </>
  );
}
