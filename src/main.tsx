import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import '@/index.css';
// import App from '@/App.tsx';
import { store, persistor } from '@/store';
import SignInPage from '@/pages/SignInPage.tsx';
import HomeScreen from '@/pages/HomeScreen.tsx';
import ConsultationsPage from '@/pages/ConsultationsPage.tsx';
import NewConsultationPage from '@/pages/NewConsultationPage.tsx';
import ConsultationDetailsPage from '@/pages/ConsultationDetailsPage.tsx';
import AppointmentsPage from '@/pages/AppointmentsPage.tsx';
import PatientsPage from '@/pages/PatientsPage.tsx';
import SettingsPage from '@/pages/SettingsPage.tsx';
import RequireAuth from '@/components/RequireAuth';
import GuestOnly from '@/components/GuestOnly';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/sign-in" replace />} />
            <Route element={<GuestOnly />}>
              <Route path="/sign-in" element={<SignInPage />} />
            </Route>
            <Route element={<RequireAuth />}>
              <Route path="/home" element={<HomeScreen />}>
                <Route index element={<Navigate to="consultation" replace />} />
                <Route path="consultation" element={<ConsultationsPage />} />
                <Route
                  path="consultation/new"
                  element={<NewConsultationPage />}
                />
                <Route
                  path="consultation/:id"
                  element={<ConsultationDetailsPage />}
                />
                <Route path="appointments" element={<AppointmentsPage />} />
                <Route path="patients" element={<PatientsPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </StrictMode>,
);
