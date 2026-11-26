import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import { ToastProvider } from '../context/ToastContext';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/search/SearchModal';
import { HomePage } from '../pages/HomePage';
import { CategoryPage } from '../pages/CategoryPage';
import { ToolDispatcherPage } from '../pages/ToolDispatcherPage';
import { ToolsDirectoryPage } from '../pages/ToolsDirectoryPage';
import { GuidesIndexPage, GuideDetailPage } from '../pages/GuidesPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { 
  AboutPage, 
  PrivacyPolicyPage, 
  TermsPage, 
  DisclaimerPage, 
  CookiePolicyPage, 
  ContactPage 
} from '../pages/legal/LegalPages';

export const App: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <FavoritesProvider>
            <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Header onOpenSearch={() => setSearchOpen(true)} />
            
            <main className="flex-grow">
              <Routes>
                {/* Home */}
                <Route path="/" element={<HomePage onOpenSearch={() => setSearchOpen(true)} />} />

                {/* Complete Directory & Educational Guides */}
                <Route path="/tools" element={<ToolsDirectoryPage />} />
                <Route path="/guides" element={<GuidesIndexPage />} />
                <Route path="/guides/:slug" element={<GuideDetailPage />} />

                {/* Legal & Static Information */}
                <Route path="/about" element={<AboutPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-conditions" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* Individual Tool Pages: /calculators/emi-calculator, etc. */}
                <Route path="/:categoryId/:toolId" element={<ToolDispatcherPage />} />

                {/* Category Hubs: /calculators, /students, etc. */}
                <Route path="/:categoryId" element={<CategoryPage />} />

                {/* Catch-all 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>

            <Footer />

            {/* Global Quick Search Modal (Cmd+K / Ctrl+K) */}
            <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
          </div>
            </BrowserRouter>
          </FavoritesProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
