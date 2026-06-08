import { motion } from 'framer-motion';
import { recentClients } from '../../data/mockData';

const ClientsPanel = () => {
  return (
    <motion.div
      key="clients"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-5 sm:space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#333]">Dossiers clients</h2>
          <p className="text-xs sm:text-sm text-[#666]">Suivi personnalisé et centralisation des données</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-[#333] text-xs sm:text-sm font-semibold shadow-lg shadow-[#98FF98]/20"
        >
          + Nouveau dossier
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {recentClients.map((client, index) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-lg shadow-[#ADD8E6]/10"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E6E6FA]/30 rounded-full blur-3xl group-hover:bg-[#98FF98]/30 transition-colors duration-500" />

            <div className="relative flex items-start gap-4">
              <img
                src={client.avatar}
                alt={client.name}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover ring-2 ring-[#ADD8E6]/30"
              />
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-bold text-[#333]">{client.name}</h3>
                <p className="text-xs text-[#999] mt-0.5">{client.specialty}</p>
                <p className="text-[10px] text-[#666] mt-2">Dernière session : {client.lastSession}</p>
              </div>
            </div>

            <div className="relative mt-4">
              <div className="flex justify-between text-[10px] sm:text-xs text-[#666] mb-1.5">
                <span>Progression du suivi</span>
                <span className="font-semibold">{client.progress}%</span>
              </div>
              <div className="h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${client.progress}%` }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                />
              </div>
            </div>

            <div className="relative flex gap-2 mt-4">
              {['Voir dossier', 'Session', 'Document'].map((btn) => (
                <motion.button
                  key={btn}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-2 text-[10px] sm:text-xs font-medium rounded-xl bg-[#F5F5F5] hover:bg-[#E6E6FA]/60 text-[#333] transition-colors"
                >
                  {btn}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ClientsPanel;
