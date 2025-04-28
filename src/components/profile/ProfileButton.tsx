import { cn } from "@/lib/utils";
import Avatar from "antd/es/avatar/Avatar";
import { useCallback } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface ProfileButtonProps {
  className?: string;
  onProfileClick?: () => void;
}

export function ProfileButton({
  className,
  onProfileClick,
}: ProfileButtonProps) {
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        onProfileClick?.();
      }
    },
    [onProfileClick]
  );

  const { profile_pic } = useSelector((state: RootState) => state.userState);

  const imageSrc = "/icons/avatar-icon.png";

  return (
    <button
      className={cn(
        "relative group focus:outline-none focus:ring-2 focus:ring-[#4120a9] focus:ring-offset-2 rounded-full",
        className
      )}
      onClick={onProfileClick}
      onKeyDown={handleKeyDown}
      aria-label="Open profile settings"
      title="Profile settings"
    >
      <Avatar
        className="w-10 h-10 transition-transform duration-200 group-hover:scale-105"
        // className="w-10 h-10"
        src={profile_pic ? profile_pic : imageSrc}
      />
      <span className="sr-only">Open profile setting</span>
    </button>
  );
}
