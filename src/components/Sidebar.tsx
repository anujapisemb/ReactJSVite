import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { navItems } from '@/components/sidebarNavItems';
import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/store/hooks';
import { signOut } from '@/store/authSlice';
import { useTabs } from '@/context/TabsContext';

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { activePath, openTab } = useTabs();

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    dispatch(signOut());
    navigate('/sign-in', { replace: true });
  };

  return (
    <aside
      className={`relative flex flex-col bg-secondary-500 transition-all duration-200 ${
        collapsed ? 'w-16' : 'w-60'
      } m-3 rounded-lg shadow-sm`}
    >
      <nav className="flex-1 py-4">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = item.path === activePath;

            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => openTab(item.path, item.label)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-5 py-2.5 transition-colors ${
                    isActive
                      ? 'bg-secondary-400 text-grey-100 border-primary-500'
                      : 'text-grey-300 border-transparent hover:bg-secondary-400 hover:text-grey-100'
                  }`}
                >
                  {item.icon}
                  {!collapsed && (
                    <span className="text-sm font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        title={collapsed ? 'Logout' : undefined}
        onClick={() => setShowLogoutConfirm(true)}
        className="w-full flex items-center gap-3 px-5 py-2.5 mb-2 text-orange-600 border-l-2 border-transparent hover:bg-secondary-400 transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="size-5 shrink-0"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
        {!collapsed && (
          <span className="text-sm font-medium whitespace-nowrap">Logout</span>
        )}
      </button>

      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
        className="absolute top-1/6 -right-3 -translate-y-1/2 flex items-center justify-center size-6 rounded-full bg-secondary-400 text-grey-100 border border-secondary-300 shadow-sm hover:bg-secondary-300 transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className={`size-3.5 transition-transform ${collapsed ? 'rotate-180' : ''}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-grey-900">Logout</h2>
            <p className="mt-3 text-grey-600">
              Are you sure you want to logout?
            </p>

            <div className="mt-5 pt-5 border-t border-grey-200 flex items-center justify-end gap-3">
              <Button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="w-auto bg-white text-primary-600 border border-primary-400 shadow-none hover:bg-primary-100"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleLogout}
                className="w-auto bg-red-500 text-grey-100 hover:bg-red-600"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
