import { motion } from 'framer-motion';
import { documents } from '../../data/mockData';

const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
  'généré': { bg: 'bg-[#98FF98]/30', text: 'text-emerald-700', label: 'Généré' },
  'en_cours': { bg: 'bg-[#ADD8E6]/40', text: 'text-blue-700', label: 'En cours' },
  'brouillon': { bg: 'bg-[#E6E6FA]/60', text: 'text-purple-700', label: 'Brouillon' },
};

const DocumentsPanel = () => {
  return (
    <motion.div
      key="documents"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-5 sm:space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#333]">Documents automatisés</h2>
          <p className="text-xs sm:text-sm text-[#666]">Génération et gestion de vos documents administratifs</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ADD8E6] to-[#E6E6FA] text-[#333] text-xs sm:text-sm font-semibold shadow-lg shadow-[#ADD8E6]/20"
        >
          Générer un document
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 overflow-hidden shadow-lg shadow-[#ADD8E6]/10"
        >
          <div className="p-4 sm:p-5 border-b border-[#F5F5F5]">
            <h3 className="text-sm font-bold text-[#333]">Documents récents</h3>
          </div>
          <div className="divide-y divide-[#F5F5F5]">
            {documents.map((doc, index) => {
              const style = statusStyles[doc.status];
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ backgroundColor: 'rgba(245, 245, 245, 0.6)', x: 4 }}
                  className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 cursor-pointer transition-all"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#E6E6FA] to-[#ADD8E6]/30 flex items-center justify-center text-lg">
                    📄
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#333] truncate">{doc.title}</p>
                    <p className="text-[10px] sm:text-xs text-[#999]">{doc.type} · {doc.date}</p>
                  </div>
                  <span className={`text-[9px] sm:text-[10px] px-2 py-1 rounded-full font-medium ${style.bg} ${style.text}`}>
                    {style.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg shadow-[#ADD8E6]/10"
        >
          <img
            src="https://images.unsplash.com/photo-1519494026894-397ebd54a0f6?w=600&h=800&fit=crop"
            alt="Documents santé"
            className="w-full h-48 lg:h-full object-cover"
          />
          <div className="p-4 bg-white/90 backdrop-blur-sm">
            <p className="text-xs font-semibold text-[#333]">Automatisation intelligente</p>
            <p className="text-[10px] text-[#666] mt-1">Gagnez jusqu&apos;à 5h par semaine sur vos tâches administratives.</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {['Rapport', 'Plan de soins', 'Évaluation', 'Consentement'].map((type, i) => (
          <motion.button
            key={type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-4 sm:p-5 rounded-2xl bg-white/80 border border-white/60 text-center shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-[#F5F5F5] flex items-center justify-center text-lg">
              {['📊', '💚', '📋', '✍️'][i]}
            </div>
            <p className="text-[10px] sm:text-xs font-semibold text-[#333]">{type}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default DocumentsPanel;
