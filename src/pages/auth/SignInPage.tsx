import { SignInForm } from "@/components/auth/SignInForm";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const signInText = {
  en: {
    title: "Welcome back",
    description: "Sign in to your account to continue",
  },
  fr: {
    title: "Bon retour",
    description: "Connectez-vous à votre compte pour continuer",
  },
  es: {
    title: "Bienvenido de nuevo",
    description: "Inicia sesión en tu cuenta para continuar",
  },
  ko: {
    title: "다시 오신 것을 환영합니다",
    description: "계속하려면 계정에 로그인하세요",
  },
};
export function SignInPage() {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <AuthLayout>
      <AuthHeader
        title={signInText[language as Language].title}
        description={signInText[language as Language].description}
      />
      <SignInForm />
    </AuthLayout>
  );
}
