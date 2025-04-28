import { RootState } from "@/store/store";
import { Divider } from "antd";
import { ReactNode } from "react";
import { useSelector } from "react-redux";

const SettingCard = ({
  icon,
  onClick,
  title,
  isPremium,
  isAddPic,
  isWallpic,
  isRetouchPic,
  isLast,
}: {
  icon: ReactNode;
  onClick: () => void;
  title: string;
  isPremium: boolean;
  isAddPic: boolean;
  isWallpic: boolean;
  isRetouchPic: boolean;
  isLast?: boolean;
}) => {
  const { retouch_mode, retouch_replace_image_or_prompt } = useSelector(
    (state: RootState) => state.drawingCanvas
  );
  const { image_or_prompt } = useSelector(
    (state: RootState) => state.generationState
  );

  const addPicStyle =
    "flex flex-col gap-y-1 py-1 lg:py-0 text-center justify-center items-center w-full -order-1 md:order-none md:w-[73px] md:h-[73px] cursor-pointer md:-mt-[3.5rem] bg-slate-800 hover:bg-black md:rounded-full";

  const addWallPicStyle = `flex flex-col gap-y-1 p-1 text-center justify-center items-center -order-1 md:order-none ${
    image_or_prompt === "prompt_staging" ? "w-full" : "w-[47%]"
  } md:w-[80px] md:h-[70px] cursor-pointer md:-mt-[3.5rem] bg-slate-600 hover:bg-black md:rounded-md`;

  const addRetouchPicSTyle = `flex flex-col gap-y-1 p-1 text-center justify-center items-center -order-1 md:order-none ${
    retouch_mode === "replace_object" &&
    retouch_replace_image_or_prompt === "prompt_staging"
      ? "w-full"
      : "w-[47%]"
  } md:w-[80px] md:h-[70px] cursor-pointer md:-mt-[3.5rem] bg-slate-600 hover:bg-black md:rounded-md`;

  const settingCardStyle =
    "flex flex-col gap-y-1 text-center justify-center items-center p-1 cursor-pointer relative  mx-1 md:mx-0";
  return (
    <>
      <div
        className={
          isAddPic
            ? addPicStyle
            : isWallpic
            ? addWallPicStyle
            : isRetouchPic
            ? addRetouchPicSTyle
            : settingCardStyle
        }
        onClick={onClick}
      >
        {icon}
        <p
          className={`${
            isAddPic || isWallpic || isRetouchPic
              ? "text-[.6rem] md:text-[.65rem] text-white"
              : "text-[.65rem] md:text-[.75rem]"
          }`}
        >
          {title}
        </p>
        {isPremium && (
          <img
            src="/icons/premium-icon.png"
            alt="premium feature"
            className="absolute -right-2 -top-1 md:-top-4 w-[20px] md:w-[30px]"
          />
        )}
      </div>
      {!isLast && (
        <Divider
          type="vertical"
          style={{ borderColor: "#7a7a7a" }}
          className="!hidden md:!block"
        />
      )}
    </>
  );
};

export default SettingCard;
