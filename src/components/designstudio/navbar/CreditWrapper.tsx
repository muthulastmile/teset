import { useSelector } from "react-redux";
import styles from "./navbar.module.css";
import { RootState } from "@/store/store";
import { Spin } from "antd";
import { Language } from "@/store/languageSlice";

const creditText = {
  en: {
    text: "Credits",
  },
  fr: {
    text: "Crédits",
  },
  es: {
    text: "Créditos",
  },
  ko: {
    text: "크레딧",
  },
};

const CreditWrapper = () => {
  const { credits } = useSelector((state: RootState) => state.userState);

  const language = useSelector((state: RootState) => state.languageState);
  return (
    <>
      <div className={`${styles.credit_box} !hidden md:!flex`}>
        <img
          src="/icons/credit-coin-icon.png"
          alt="coin icon"
          className="mr-2"
        />
        {credits !== null ? (
          <p className={styles.credit_no}>{credits || 0}</p>
        ) : (
          <Spin size="small" />
        )}
        <a className={styles.credit_title} href="/pricing">
          {creditText[language as Language].text}
        </a>
      </div>
      <div className="flex flex-col items-center gap-y-1/2 mt-1 md:!hidden">
        <p className="text-[0.65rem] text-zinc-700">
          {creditText[language as Language].text}
        </p>
        {credits !== null ? (
          <p className="text-[0.65rem] text-zinc-900 font-bold">
            {credits || 0}
          </p>
        ) : (
          <Spin size="small" />
        )}
      </div>
    </>
  );
};

export default CreditWrapper;
