import { Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { GalleryPage } from "@/pages/GalleryPage";
import { PricingPage } from "@/pages/PricingPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { SignInPage } from "@/pages/auth/SignInPage";
import { SignUpPage } from "@/pages/auth/SignUpPage";
import { TutorialPage } from "@/pages/TutorialPage";
import { SurfaceLibraryPage } from "@/pages/SurfaceLibraryPage";
import { ProductLibraryPage } from "@/pages/ProductLibraryPage";
import DesignStudio from "./pages/DesignStudio";

import { Provider } from "react-redux";
import store from "./store/store";
import VerifyOtp from "./pages/auth/VerifyOtp";
import { ForgotPassword } from "./pages/auth/ForgotPassword";
import { ConfigProvider } from "antd";
import NavBarShowr from "./components/designstudio/navbar/NavBarShowr";
import { ResetPassword } from "./pages/auth/ResetPassword";

export function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#FF9800", // Set primary color to orange
        },
      }}
    >
      <Provider store={store}>
        {/* <SlidingSidebar /> */}
        <NavBarShowr />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/design-studio" element={<DesignStudio />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/tutorial" element={<TutorialPage />} />
          <Route path="/surface-library" element={<SurfaceLibraryPage />} />
          <Route path="/product-library" element={<ProductLibraryPage />} />
          <Route path="/settings/profile" element={<ProfilePage />} />
          <Route
            path="/settings"
            element={<Navigate to="/settings/profile" replace />}
          />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
        </Routes>
      </Provider>
    </ConfigProvider>
  );
}
