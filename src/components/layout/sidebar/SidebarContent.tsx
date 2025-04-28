// import { Logo } from './Logo';
import { UserProfile } from "./sections/UserProfile";
import { Navigation } from "./navigation/Navigation";
import { FooterSection } from "./sections/FooterSection";
import { sidebarContentStyles } from "./styles";
import { handleFethUserInfo } from "@/lib/constants/handler";
import { updateUserState } from "@/store/userSlice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

import styles from "../../../components/designstudio/navbar/navbar.module.css";
import { Link } from "react-router-dom";

interface SidebarContentProps {
  isCollapsed?: boolean;
}

export function SidebarContent({ isCollapsed = false }: SidebarContentProps) {
  const token = localStorage.getItem("accessToken");
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      return;
    } else {
      const fetchUser = async () => {
        // Example check for token

        if (token) {
          const { success, data, errorMessage } = await handleFethUserInfo(
            token
          );

          if (success && data) {
            dispatch(updateUserState(data));
          } else {
            console.error("Error fetching user info:", errorMessage);
          }
        }
      };
      fetchUser();
    }
  }, [dispatch]);

  return (
    <div className={sidebarContentStyles}>
      <div className={`${styles.logo_wrapper} ml-5`}>
        <Link to="/">
          <img
            src="/icons/logo-white.png"
            alt="styly logo"
            className="w-[60px] -mb-[0.15rem]"
          />
        </Link>
        <Link to="/" className={`${styles.logo_text} text-white -ml-3`}>
          STYLY
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-y-4 mt-8">
        {token && <UserProfile isCollapsed={isCollapsed} />}
        <Navigation isCollapsed={isCollapsed} />
      </div>
      <FooterSection isCollapsed={isCollapsed} />
    </div>
  );
}
