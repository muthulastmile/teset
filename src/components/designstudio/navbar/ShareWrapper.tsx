import { useSelector } from "react-redux";
import ShareLink from "./ShareLink";
import styles from "./navbar.module.css";
import { RootState } from "@/store/store";
import { message } from "antd";
import { NoticeType } from "antd/es/message/interface";

interface ShareLinkData {
  handleShare: () => void;
  title: string;
  icon: string;
}

const ShareWrapper = () => {
  const { photo } = useSelector((state: RootState) => state.generationState);
  const imageUrl = photo && typeof photo === "string" ? photo : null;

  const [messageApi, contextHolder] = message.useMessage();

  const successToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const errorToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const shareLinkData: ShareLinkData[] = [
    {
      handleShare: () => {
        if (imageUrl === null) {
          errorToast(
            "warning",
            "Please generate an image to share with others."
          );
          return;
        }
        const url = `https://wa.me/?text=${encodeURIComponent(imageUrl!)}`;
        window.open(url, "_blank");
      },
      title: "Whatsapp",
      icon: "/icons/whatsapp-icon.png",
    },
    {
      handleShare: () => {
        if (imageUrl === null) {
          errorToast(
            "warning",
            "Please generate an image to share with others."
          );
          return;
        }
        const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          imageUrl!
        )}`;
        window.open(url, "_blank");
      },
      title: "Facebook",
      icon: "/icons/facebook-icon.png",
    },
    {
      handleShare: () => {
        if (imageUrl === null) {
          errorToast(
            "warning",
            "Please generate an image to share with others."
          );
          return;
        }
        const url = `https://t.me/share/url?url=${encodeURIComponent(
          imageUrl!
        )}`;
        window.open(url, "_blank");
      },
      title: "Telegram",
      icon: "/icons/telegram-icon.png",
    },
    {
      handleShare: () => {
        if (imageUrl === null) {
          errorToast(
            "warning",
            "Please generate an image to share with others."
          );
          return;
        }
        const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
          imageUrl!
        )}`;
        window.open(url, "_blank");
      },
      title: "Twitter",
      icon: "/icons/twitter-icon.png",
    },
    {
      handleShare: async () => {
        if (imageUrl === null) {
          errorToast(
            "warning",
            "Please generate an image to share with others."
          );
          return;
        }
        try {
          await navigator.clipboard.writeText(imageUrl!);
          successToast("success", "Link copied to clipboard!");
          // alert("Link copied to clipboard!");
        } catch (err) {
          console.error("Failed to copy: ", err);
        }
      },
      title: "Copy Link",
      icon: "/icons/copy-link-icon.png",
    },
  ];
  return (
    <div className={`${styles.share_btn} w-[28px] hidden sm:block md:w-[30px]`}>
      {contextHolder}
      <img
        src="/icons/share-icon.png"
        alt="share icon"
        width={15}
        height={15}
      />
      <div className={styles.social_links_wrapper}>
        {shareLinkData.map((shareLink) => {
          return (
            <ShareLink
              key={shareLink.title}
              handleShare={shareLink.handleShare}
              title={shareLink.title}
              icon={shareLink.icon}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ShareWrapper;
