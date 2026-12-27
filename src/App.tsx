import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { ToastProvider } from '@/context/ToastContext';
import Layout from '@/components/Layout';
import OverviewPage from '@/pages/OverviewPage';
import ScamLibraryPage from '@/pages/ScamLibraryPage';
import LinkCheckerPage from '@/pages/LinkCheckerPage';
import LearnQuizzesPage from '@/pages/LearnQuizzesPage';
import CommunityImpactPage from '@/pages/CommunityImpactPage';
import CommunityEventsPage from '@/pages/CommunityEventsPage';
import SettingsPage from '@/pages/SettingsPage';

function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/scam-library" element={<ScamLibraryPage />} />
              <Route path="/link-checker" element={<LinkCheckerPage />} />
              <Route path="/learn" element={<LearnQuizzesPage />} />
              <Route path="/community" element={<CommunityImpactPage />} />
              <Route path="/community-events" element={<CommunityEventsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<OverviewPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AppProvider>
  );
}

export default App;
