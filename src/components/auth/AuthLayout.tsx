import { Logo } from "@/components/layout/header/Logo";
import { handleFethUserInfo } from "@/lib/constants/handler";
import { Language } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import { updateUserState } from "@/store/userSlice";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const layoutHeaderTexts = {
  en: {
    title: "Generate renders in seconds",
    content:
      "Transform your architectural visualizations with our advanced AI technology",
  },
  fr: {
    title: "Générez des rendus en quelques secondes",
    content:
      "Transformez vos visualisations architecturales avec notre technologie IA avancée",
  },
  es: {
    title: "Genera renders en segundos",
    content:
      "Transforma tus visualizaciones arquitectónicas con nuestra avanzada tecnología de IA",
  },
  ko: {
    title: "몇 초 안에 렌더링 생성",
    content: "첨단 AI 기술로 건축 시각화를 변환하세요",
  },
};
export function AuthLayout({ children }: AuthLayoutProps) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("accessToken"); // Example check for token

      if (token) {
        const { success, data, errorMessage } = await handleFethUserInfo(token);

        if (success && data) {
          dispatch(updateUserState(data));
        } else {
          console.error("Error fetching user info:", errorMessage);
        }

        navigate("/"); // Redirect to the dashboard or other route
      } else {
        // navigate('/signin');
      }
    };

    fetchUser();
  }, [navigate, dispatch]);

  const language = useSelector((state: RootState) => state.languageState);
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left side - Hero Image */}
      <div className="hidden md:block bg-[#4120a9] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white space-y-6">
            <h1 className="text-5xl font-bold leading-tight">
              {layoutHeaderTexts[language as Language].title}
            </h1>
            <p className="text-white/80 text-lg">
              {layoutHeaderTexts[language as Language].content}
            </p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#4120a9] to-transparent opacity-50" />
      </div>

      {/* Right side - Auth Form */}
      <div className="flex flex-col min-h-screen">
        <header className="h-16 flex items-center px-4 md:px-8 border-b border-[#d6d8ff]">
          <Logo />
        </header>

        <main className="flex-1 flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-md space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
