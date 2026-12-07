import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PAGE_TITLES, type PageRoute, type ServiceOption } from './types';

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about' || hash === 'services' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash() : 'home'
  );
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(
    null
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleNavigate = useCallback(
    (page: PageRoute, service?: ServiceOption) => {
      if (service) {
        setSelectedService(service);
      } else if (page !== 'services' && page !== 'contact') {
        setSelectedService(null);
      }

      const targetHash = `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#050608] text-[#F5F5F7] font-body antialiased">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            highlightedService={selectedService}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedService={selectedService} />
        )}
      </main>

      <Footer />
    </div>
  );
}
