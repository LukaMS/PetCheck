import { useEffect } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './state/store';
import { ToastProvider } from './components/ui';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ChoosePet } from './pages/ChoosePet';
import { BodyArea } from './pages/BodyArea';
import { Questions } from './pages/Questions';
import { Result } from './pages/Result';
import { PrepSheet } from './pages/PrepSheet';
import { Emergency } from './pages/Emergency';
import { Pets, PetDetail } from './pages/Pets';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="empty">
      <p className="bold">Page not found.</p>
      <Link to="/">Go to the home screen</Link>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <ToastProvider>
        {/* HashRouter: works on GitHub Pages and from any folder, no server setup needed */}
        <HashRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="check/pet" element={<ChoosePet />} />
              <Route path="check/area" element={<BodyArea />} />
              <Route path="check/questions" element={<Questions />} />
              <Route path="check/result/:id" element={<Result />} />
              <Route path="check/prep/:id" element={<PrepSheet />} />
              <Route path="emergency" element={<Emergency />} />
              <Route path="pets" element={<Pets />} />
              <Route path="pets/:id" element={<PetDetail />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </ToastProvider>
    </StoreProvider>
  );
}
