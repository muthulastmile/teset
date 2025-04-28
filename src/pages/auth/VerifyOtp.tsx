import { AuthHeader } from "@/components/auth/AuthHeader";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { VerifyOtpForm } from "@/components/auth/VerifyOtpForm";
import { Language } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

const forgotPasswordText = {
  en: {
    title: "Verify OTP",
    description: "We've sent a 6-digit code to your email ✉️",
  },
  fr: {
    title: "Vérifier OTP",
    description: "Nous avons envoyé un code à 6 chiffres à votre e-mail ✉️",
  },
  es: {
    title: "Verificar OTP",
    description:
      "Hemos enviado un código de 6 dígitos a tu correo electrónico ✉️",
  },
  ko: {
    title: "OTP 확인",
    description: "6자리 코드를 이메일로 보냈습니다 ✉️",
  },
};
const VerifyOtp = () => {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <AuthLayout>
      <AuthHeader
        title={forgotPasswordText[language as Language].title}
        description={forgotPasswordText[language as Language].description}
      />
      <VerifyOtpForm />
    </AuthLayout>
  );
};

export default VerifyOtp;
