import { motion } from 'framer-motion';
import { decisionInsights } from '../../data/mockData';

const priorityLabels: Record<string, string> = {
  haute: 'Priorité haute',
  moyenne: 'Priorité moyenne',
  info: 'Information',
};

const DecisionPanel = () => {
  return (
    <motion.div
      key="decision"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-5 sm:space-y-6"
    >
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-[#333]">Aide à la décision</h2>
        <p className="text-xs sm:text-sm text-[#666]">Recommandations intelligentes pour optimiser votre pratique</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {decisionInsights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -6 }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-lg shadow-[#ADD8E6]/10"
          >
            <div
              className="absolute -right-8 -top-8 w-32 h-32 rounded-full blur-3xl opacity-40"
              style={{ backgroundColor: insight.color }}
            />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: insight.color }}
                />
                <span className="text-[10px] sm:text-xs font-semibold text-[#666] uppercase tracking-wide">
                  {priorityLabels[insight.priority]}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#333] mb-2">{insight.title}</h3>
              <p className="text-xs sm:text-sm text-[#666] leading-relaxed">{insight.description}</p>
              <motion.button
                whileHover={{ x: 4 }}
                className="mt-4 text-xs font-semibold text-[#333] flex items-center gap-1"
              >
                En savoir plus
                <span>→</span>
              </motion.button>
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-8"
          style={{ background: 'linear-gradient(135deg, #98FF98 0%, #ADD8E6 50%, #E6E6FA 100%)' }}
        >
          <div className="absolute inset-0 opacity-10">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-20 h-20 border border-white rounded-full"
                style={{ left: `${15 + i * 15}%`, top: `${10 + (i % 3) * 25}%` }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
              />
            ))}
          </div>

          <div className="relative flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-base sm:text-lg font-bold text-[#333] mb-2">Assistant IA WellBase</h3>
              <p className="text-xs sm:text-sm text-[#333]/80 leading-relaxed">
                Obtenez des suggestions personnalisées basées sur l&apos;analyse de vos dossiers clients et l&apos;historique de vos sessions.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#333] text-white text-xs sm:text-sm font-semibold hover:bg-[#555] transition-colors"
              >
                Lancer l&apos;assistant
              </motion.button>
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&h=300&fit=crop"
                alt="Assistant bien-être"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default DecisionPanel;
