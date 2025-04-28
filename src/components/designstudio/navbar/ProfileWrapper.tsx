import { useSelector } from "react-redux";
import styles from "./navbar.module.css";
import { RootState } from "@/store/store";
import { Spin } from "antd";
import Avatar from "antd/es/avatar/Avatar";
import { Link } from "react-router-dom";

const defaultUserProfile = "/icons/avatar-icon.png";

const ProfileWrapper = () => {
  const { username, plan, profile_pic } = useSelector(
    (state: RootState) => state.userState
  );
  return (
    <div className={styles.profile_box}>
      <Link
        to="/settings/profile"
        className={`${styles.profile_img} md:w-[45px] md:h-[45px] h-[38px] w-[38px]`}
      >
        <Avatar
          src={profile_pic ? profile_pic : defaultUserProfile}
          className="w-10 h-10"
        />
      </Link>
      <div className="hidden sm:block">
        {username && plan ? (
          <Link
            to="/settings/profile"
            className={`${styles.profile_detail_box}`}
          >
            <p className={styles.profile_name}>{username || ""}</p>
            <p className={styles.profile_plan}>{plan || ""}</p>
          </Link>
        ) : (
          <Spin size="small" />
        )}
      </div>
    </div>
  );
};

export default ProfileWrapper;
