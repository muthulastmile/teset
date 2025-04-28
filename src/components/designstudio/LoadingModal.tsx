import styles from "./loadingmodal.module.css";

const LoadingModal = ({
  loadingText,
  loadingTextName,
}: {
  loadingText: string;
  loadingTextName: string;
}) => {
  return (
    <div className="fixed top-0 right-0 w-full h-full bg-slate-100/40 z-20">
      <div id="loading" className={`${styles.loading_overlay} z-40`}>
        <img
          src="/icons/loading-animation.gif"
          alt="loading box"
          className="loading-box-icon"
        />
        <p id="loading-text">{loadingText}</p>
        <p id={styles.loading_text_name}>{loadingTextName}</p>
      </div>
    </div>
  );
};

export default LoadingModal;
