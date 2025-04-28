import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const forgotPasswordText = {
  en: {
    title: "Forgot Your Password? 🤔 🔑",
    description: "Enter your Email to reset your password",
  },
  fr: {
    title: "Mot de passe oublié ? 🤔 🔑",
    description: "Entrez votre e-mail pour réinitialiser votre mot de passe",
  },
  es: {
    title: "¿Olvidaste tu contraseña? 🤔 🔑",
    description: "Ingresa tu correo electrónico para restablecer tu contraseña",
  },
  ko: {
    title: "비밀번호를 잊으셨나요? 🤔 🔑",
    description: "비밀번호를 재설정하려면 이메일을 입력하세요",
  },
};
export function ForgotPassword() {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <AuthLayout>
      <AuthHeader
        title={forgotPasswordText[language as Language].title}
        description={forgotPasswordText[language as Language].description}
      />
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
