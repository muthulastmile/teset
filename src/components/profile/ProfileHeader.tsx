import { cn } from "@/lib/utils";
import { typography } from "@/lib/constants/typography";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const profileHeader = {
  en: {
    title: "Profile Settings",
    content: "Manage your personal information and account preferences",
  },
  fr: {
    title: "Paramètres du Profil",
    content:
      "Gérez vos informations personnelles et les préférences de votre compte",
  },
  es: {
    title: "Configuración del Perfil",
    content: "Gestiona tu información personal y las preferencias de tu cuenta",
  },
  ko: {
    title: "프로필 설정",
    content: "개인 정보 및 계정 설정을 관리하세요",
  },
};
export function ProfileHeader() {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <div>
      <h1 className={cn(typography.heading.primary, "my-2")}>
        {profileHeader[language as Language].title}
      </h1>
      <p className={typography.body.large}>
        {profileHeader[language as Language].content}
      </p>
    </div>
  );
}
