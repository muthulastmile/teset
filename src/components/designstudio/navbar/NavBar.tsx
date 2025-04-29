import { ReactNode } from "react";
import styles from "./navbar.module.css";

import NavBarShowr from "./NavBarShowr";
import LanguageSelector from "@/components/LanguageSelector";
import { Link } from "react-router-dom";

interface NavBarProps {
  children?: ReactNode;
}

const NavBar = ({ children }: NavBarProps) => {
  return (
    <div
      className={`${styles.navbar} bg-white px-[1rem] py-[0.5rem] md:px-[2rem] fixed top-0 z-30`}
    >
      <NavBarShowr />
      <NavBarLogo />
      {children}
    </div>
  );
};

export default NavBar;

export const NavBarLogo = () => {
  return (
    <div className={`${styles.logo_wrapper} ml-3 flex items-center`}>
      <LanguageSelector />
      <div className="flex items-baseline gap-x-1">
        <Link to="/">
          <img
            src="/icons/logo.png"
            alt="styly logo"
            className="w-[25px] md:w-[30px]"
          />
        </Link>
        <Link
          to="/"
          className={`${styles.logo_text} text-[.65rem] md:text-[.75rem]`}
        >
          STYLY
        </Link>
      </div>
    </div>
  );
};
