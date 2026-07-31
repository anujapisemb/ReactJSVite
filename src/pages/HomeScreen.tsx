import { Outlet } from 'react-router-dom';

import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import TabBar from '@/components/TabBar';
import { TabsProvider } from '@/context/TabsContext';

function HomeScreen() {
  return (
    <TabsProvider>
      <div className="h-screen w-full flex flex-col bg-secondary-700">
        <Header userName="Anuja Pise" userEmail="anujapise95@gmail.com" />

        <div className="flex-1 flex overflow-hidden">
          <Sidebar />

          <main className="flex-1 flex flex-col overflow-hidden bg-grey-100 m-3 rounded-lg shadow-sm">
            <TabBar />

            <div className="flex-1 overflow-auto p-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </TabsProvider>
  );
}

export default HomeScreen;
