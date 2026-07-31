import { useTabs } from '@/context/TabsContext';

function TabBar() {
  const { tabs, activePath, openTab, closeTab } = useTabs();

  return (
    <div className="flex items-center gap-1 pt-3 bg-secondary-700 rounded-t-lg overflow-x-auto">
      {tabs.map((tab) => {
        const isActive = tab.path === activePath;

        return (
          <div
            key={tab.path}
            onClick={() => openTab(tab.path, tab.label)}
            role="tab"
            aria-selected={isActive}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                openTab(tab.path, tab.label);
              }
            }}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg cursor-pointer whitespace-nowrap transition-colors ${
              isActive
                ? 'bg-grey-100 text-grey-900'
                : 'text-grey-300 hover:bg-secondary-500'
            }`}
          >
            <span>{tab.label}</span>
            {tab.closable && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  closeTab(tab.path);
                }}
                aria-label={`Close ${tab.label} tab`}
                className={`flex items-center justify-center size-4 rounded hover:bg-grey-300/50 ${
                  isActive ? 'text-grey-600' : 'text-grey-300'
                }`}
              >
                ×
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default TabBar;
