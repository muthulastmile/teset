import styles from '../../../components/designstudio/navbar/navbar.module.css';

export function Footer() {
  return (
    <footer className="border-t border-[#d6d8ff] py-2 mt-12 flex items-center justify-center">
      <div className={`${styles.logo_wrapper} ml-5`}>
        <a href="/">
          <img src="/icons/logo.png" alt="styly logo" width={30} height={30} />
        </a>
        <a href="/" className={styles.logo_text}>
          STYLY
        </a>
      </div>
    </footer>
  );
}
