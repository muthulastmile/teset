import { SignUpForm } from "@/components/auth/SignUpForm";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const signUpText = {
  en: {
    title: "Create an account",
    description: "Join us to start creating amazing designs",
  },
  fr: {
    title: "Créer un compte",
    description:
      "Rejoignez-nous pour commencer à créer des designs incroyables",
  },
  es: {
    title: "Crea una cuenta",
    description: "Únete a nosotros para empezar a crear diseños asombrosos",
  },
  ko: {
    title: "계정 만들기",
    description: "놀라운 디자인을 만들기 위해 가입하세요",
  },
};
export function SignUpPage() {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <AuthLayout>
      <AuthHeader
        title={signUpText[language as Language].title}
        description={signUpText[language as Language].description}
      />
      <SignUpForm />
    </AuthLayout>
  );
}
