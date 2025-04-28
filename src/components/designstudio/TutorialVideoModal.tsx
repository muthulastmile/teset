import { useSelector } from "react-redux";
import styles from "./experinceStyle.module.css";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const tutorialVideoText = {
  en: {
    title: "Welcome to Styly",
    content: "A Quick Guide to Our Interface!",
    more: "Watch more..",
  },
  fr: {
    title: "Bienvenue sur Styly",
    content: "Un guide rapide de notre interface!",
    more: "Regarder plus..",
  },
  es: {
    title: "Bienvenido a Styly",
    content: "Una guía rápida de nuestra interfaz!",
    more: "Ver más..",
  },
  ko: {
    title: "Styly에 오신 것을 환영합니다",
    content: "인터페이스에 대한 빠른 가이드!",
    more: "더 보기..",
  },
};
const TutorialVideoModal = ({ onClick }: { onClick: () => void }) => {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <div className={styles.youtube_popup} id="youtube-popup">
      <div className={styles.youtube_video_container}>
        <h1
          className={styles.youtube_popup_close}
          id="youtube-close"
          onClick={() => onClick()}
        >
          &times;
        </h1>

        <iframe
          height="250"
          src="https://www.youtube.com/embed/p1DRxjBDIME?si=WADmMQ76vSNusY3V"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
        <p className={styles.youtube_popup_title}>
          {tutorialVideoText[language as Language].title}
        </p>
        <p className={styles.youtube_popup_desc}>
          {tutorialVideoText[language as Language].content}
        </p>
        <a
          href="https://www.youtube.com/watch?v=OgqteOjLJeQ&list=PLAQ_KfUzbhSF62xM1fg9Ule2OkkjhvvH4"
          target="_blank"
          rel="noopener noreferrer"
        >
          {tutorialVideoText[language as Language].more}
        </a>
      </div>
    </div>
  );
};

export default TutorialVideoModal;
