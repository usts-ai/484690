import { motion } from 'framer-motion';
import { recentClients } from '../../data/mockData';

const statusColors: Record<string, string> = {
  actif: 'bg-[#98FF98]/40 text-emerald-700',
  en_attente: 'bg-[#FFD700]/30 text-amber-700',
  'archivé': 'bg-[#F5F5F5] text-[#999]',
};

const statusLabels: Record<string, string> = {
  actif: 'Actif',
  en_attente: 'En attente',
  'archivé': 'Archivé',
};

const RecentClients = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-4 sm:p-6 shadow-lg shadow-[#ADD8E6]/10"
    >
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <h3 className="text-sm sm:text-base font-bold text-[#333]">Clients récents</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-[10px] sm:text-xs font-semibold text-[#ADD8E6] hover:text-[#333] transition-colors"
        >
          Voir tout →
        </motion.button>
      </div>

      <div className="space-y-3">
        {recentClients.map((client, index) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.08 }}
            whileHover={{ x: 4, backgroundColor: 'rgba(245, 245, 245, 0.8)' }}
            className="flex items-center gap-3 p-2.5 sm:p-3 rounded-2xl transition-colors cursor-pointer group"
          >
            <div className="relative">
              <img
                src={client.avatar}
                alt={client.name}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover ring-2 ring-transparent group-hover:ring-[#98FF98]/50 transition-all"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#98FF98] rounded-full border-2 border-white" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs sm:text-sm font-semibold text-[#333] truncate">{client.name}</p>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${statusColors[client.status]}`}>
                  {statusLabels[client.status]}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-[#999] truncate">{client.specialty}</p>
            </div>

            <div className="hidden sm:block text-right">
              <p className="text-[10px] text-[#999]">{client.lastSession}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-16 h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${client.progress}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                  />
                </div>
                <span className="text-[9px] text-[#666] font-medium">{client.progress}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentClients;
