import { motion } from 'framer-motion';
import { navItems } from '../../data/mockData';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ activeSection, onSectionChange, isOpen, onClose }: SidebarProps) => {
  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="hidden lg:block mb-8"
        >
          <p className="text-xs font-semibold text-[#999] uppercase tracking-widest mb-4">Navigation</p>
        </motion.div>

        <nav className="space-y-1.5">
          {navItems.map((item, index) => {
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onSectionChange(item.id);
                  onClose();
                }}
                className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all duration-300 ${
                  isActive
                    ? 'text-[#333] font-semibold'
                    : 'text-[#666] hover:text-[#333] hover:bg-[#F5F5F5]/80'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-gradient-to-r from-[#98FF98]/40 to-[#ADD8E6]/30 rounded-2xl border border-[#98FF98]/30"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative text-lg">{item.icon}</span>
                <span className="relative text-sm">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-[#98FF98]/30 via-[#ADD8E6]/20 to-[#E6E6FA]/40 border border-[#ADD8E6]/30"
        >
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#98FF98]/20 rounded-full blur-2xl" />
          <p className="relative text-xs font-semibold text-[#333] mb-1">Plan Pro</p>
          <p className="relative text-[10px] sm:text-xs text-[#666] mb-3">Accès illimité aux outils premium</p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative w-full py-2 text-xs font-semibold rounded-xl bg-[#333] text-white hover:bg-[#555] transition-colors"
          >
            Mettre à niveau
          </motion.button>
        </motion.div>
      </div>
    </div>
  );

  return (
    <>
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 bg-white/50 backdrop-blur-sm border-r border-[#ADD8E6]/30 h-[calc(100vh-4rem)] sticky top-16"
      >
        {sidebarContent}
      </motion.aside>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="lg:hidden fixed left-0 top-16 bottom-0 w-72 bg-white/95 backdrop-blur-xl border-r border-[#ADD8E6]/30 z-50 shadow-2xl"
      >
        {sidebarContent}
      </motion.aside>
    </>
  );
};

export default Sidebar;
