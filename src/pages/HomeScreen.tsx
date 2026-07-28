import { Outlet } from 'react-router-dom';

import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

function HomeScreen() {
  return (
    <div className="h-screen w-full flex flex-col bg-secondary-700">
      <Header userName="Anuja Pise" userEmail="anujapise95@gmail.com" />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-auto p-6 bg-grey-100 m-3 rounded-lg shadow-sm">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default HomeScreen;
