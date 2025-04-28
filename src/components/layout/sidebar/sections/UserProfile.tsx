import { UpgradeButton } from '@/components/common/UpgradeButton';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

interface UserProfileProps {
  isCollapsed: boolean;
}

export function UserProfile({ isCollapsed }: UserProfileProps) {
  const { username, email } = useSelector(
    (state: RootState) => state.userState
  );

  if (isCollapsed) {
    return (
      <div className="p-3 border-b border-white/10 flex justify-center">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <span className="text-white font-medium text-sm">
            {username?.charAt(0)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 border-b border-white/10">
      <div className="mb-3">
        <h3 className="text-white font-medium text-sm truncate">{username}</h3>
        <p className="text-white/60 text-xs truncate">{email}</p>
      </div>

      <UpgradeButton className="rounded-lg" />
    </div>
  );
}
