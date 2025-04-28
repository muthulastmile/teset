import styles from './navbar.module.css';

const HelpWrapper = () => {
  return (
    <div className={`${styles.question_btn_container} w-[26px] md:w-auto`}>
      <a
        className={styles.question_btn}
        href="/tutorial"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/icons/question-icon.png" alt="Help" width={16} height={16} />
        <div className={styles.help_link_wrapper}>
          <p>Help</p>
        </div>
      </a>
    </div>
  );
};

export default HelpWrapper;
