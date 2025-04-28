import { HeaderContainer } from './header/HeaderContainer';

interface HeaderProps {
  className?: string;
  onMenuClick?: () => void;
}

export function Header({ className }: HeaderProps) {
  return (
    <HeaderContainer 
      className={className} 
    />
  );
}