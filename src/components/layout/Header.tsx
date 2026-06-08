import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onMenuToggle: () => void;
  sidebarOpen: boolean;
}

const Header = ({ onMenuToggle, sidebarOpen }: HeaderProps) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifications = [
    { id: '1', text: 'Nouveau dossier client créé', time: '5 min' },
    { id: '2', text: 'Document prêt à télécharger', time: '1h' },
    { id: '3', text: 'Rappel de session demain', time: '2h' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-[#ADD8E6]/40"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-18">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl hover:bg-[#E6E6FA]/60 transition-colors"
            aria-label="Menu"
          >
            <motion.div animate={{ rotate: sidebarOpen ? 90 : 0 }} transition={{ duration: 0.3 }}>
              <svg className="w-6 h-6 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </motion.div>
          </button>

          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center shadow-lg shadow-[#98FF98]/30">
              <span className="text-sm sm:text-base font-bold text-[#333]">WB</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base sm:text-lg font-bold text-[#333] tracking-tight">WellBase</h1>
              <p className="text-[10px] sm:text-xs text-[#666] -mt-0.5">Santé & Bien-être</p>
            </div>
          </motion.div>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Rechercher un client, un document..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F5F5F5] border border-transparent focus:border-[#ADD8E6] focus:bg-white outline-none transition-all text-sm"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
              className="relative p-2 sm:p-2.5 rounded-xl hover:bg-[#E6E6FA]/60 transition-colors"
            >
              <svg className="w-5 h-5 text-[#555]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#98FF98] rounded-full border-2 border-white" />
            </motion.button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl shadow-[#ADD8E6]/20 border border-[#E6E6FA] overflow-hidden"
                >
                  <div className="p-4 border-b border-[#F5F5F5]">
                    <h3 className="font-semibold text-[#333] text-sm">Notifications</h3>
                  </div>
                  {notifications.map((n, i) => (
                    <motion.div
                      key={n.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="px-4 py-3 hover:bg-[#F5F5F5] cursor-pointer transition-colors border-b border-[#F5F5F5] last:border-0"
                    >
                      <p className="text-sm text-[#333]">{n.text}</p>
                      <p className="text-xs text-[#999] mt-0.5">Il y a {n.time}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
              className="flex items-center gap-2 p-1.5 sm:p-2 rounded-2xl hover:bg-[#E6E6FA]/60 transition-colors"
            >
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop"
                alt="Profil"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover ring-2 ring-[#98FF98]/50"
              />
              <span className="hidden sm:block text-sm font-medium text-[#333]">Dr. Claire R.</span>
              <svg className="hidden sm:block w-4 h-4 text-[#999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-[#E6E6FA] overflow-hidden"
                >
                  {['Mon profil', 'Paramètres', 'Déconnexion'].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ backgroundColor: '#F5F5F5', x: 4 }}
                      className="px-4 py-3 text-sm text-[#333] cursor-pointer transition-colors"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
