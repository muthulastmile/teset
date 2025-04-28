import styles from './navbar.module.css';

interface ShareLinkProps {
  handleShare: () => void;
  title: string;
  icon: string;
}

const ShareLink = ({ handleShare, title, icon }: ShareLinkProps) => {
  return (
    <div className={styles.social_link_box} onClick={handleShare}>
      <img src={icon} alt={`${title} icon`} width={15} height={15} />
      <p>{title}</p>
    </div>
  );
};

export default ShareLink;
