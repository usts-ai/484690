import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';
import WelcomeHero from '../components/dashboard/WelcomeHero';
import KpiCards from '../components/dashboard/KpiCards';
import ActivityChart from '../components/dashboard/ActivityChart';
import DocumentsChart from '../components/dashboard/DocumentsChart';
import RecentClients from '../components/dashboard/RecentClients';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import ClientsPanel from '../components/dashboard/ClientsPanel';
import DocumentsPanel from '../components/dashboard/DocumentsPanel';
import DecisionPanel from '../components/dashboard/DecisionPanel';

const DashboardPage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'clients':
        return <ClientsPanel />;
      case 'documents':
        return <DocumentsPanel />;
      case 'decision':
        return <DecisionPanel />;
      default:
        return (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <WelcomeHero />
            <div className="mb-5 sm:mb-6">
              <KpiCards />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
              <ActivityChart />
              <DocumentsChart />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
              <div className="lg:col-span-2">
                <RecentClients />
              </div>
              <ActivityFeed />
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#98FF98]/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-[#ADD8E6]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#E6E6FA]/30 rounded-full blur-[100px]" />
      </div>

      <Header
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex flex-1 relative">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0">
          <div className="px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-8">
            <AnimatePresence mode="wait">
              {renderContent()}
            </AnimatePresence>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardPage;
