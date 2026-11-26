import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/search/SearchModal';
import { HomePage } from '../pages/HomePage';
import { CategoryPage } from '../pages/CategoryPage';
import { ToolDispatcherPage } from '../pages/ToolDispatcherPage';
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
    <ThemeProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Header onOpenSearch={() => setSearchOpen(true)} />
            
            <main className="flex-grow">
              <Routes>
                {/* Home */}
                <Route path="/" element={<HomePage onOpenSearch={() => setSearchOpen(true)} />} />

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
              </Routes>
            </main>

            <Footer />

            {/* Global Quick Search Modal (Cmd+K / Ctrl+K) */}
            <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
          </div>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  );
};

export default App;
