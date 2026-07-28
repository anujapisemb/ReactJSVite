import appIcon from '@/assets/react.svg';

interface HeaderProps {
  userName: string;
  userEmail: string;
  avatarUrl?: string;
}

function Header({ userName, userEmail, avatarUrl }: HeaderProps) {
  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="w-full flex items-center justify-between px-6 py-3 bg-secondary-500 shadow-sm">
      <img src={appIcon} alt="App icon" className="size-8" />

      <div className="flex items-center gap-3">
        <div className="p-0.5 rounded-full bg-linear-to-tr from-primary-400 to-secondary-400 shrink-0">
          <div className="size-10 rounded-full bg-secondary-500 flex items-center justify-center overflow-hidden">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={userName}
                className="size-full object-cover"
              />
            ) : (
              <span className="text-sm font-semibold text-grey-100">
                {initials}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-grey-100">
            {userName}
          </span>
          <span className="text-xs text-grey-300">{userEmail}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
