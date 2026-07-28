import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { navItems } from '@/components/sidebarNavItems';

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col bg-secondary-500 transition-all duration-200 ${
        collapsed ? 'w-16' : 'w-60'
      } m-3 rounded-lg shadow-sm`}
    >
      <nav className="flex-1 py-4">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.path}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-5 py-2.5 transition-colors ${
                    isActive
                      ? 'bg-secondary-400 text-grey-100 border-primary-500'
                      : 'text-grey-300 border-transparent hover:bg-secondary-400 hover:text-grey-100'
                  }`
                }
              >
                {item.icon}
                {!collapsed && (
                  <span className="text-sm font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        title={collapsed ? 'Logout' : undefined}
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
    </aside>
  );
}

export default Sidebar;
