import { motion } from 'framer-motion';
import { documentsGenerated } from '../../data/mockData';

const DocumentsChart = () => {
  const maxValue = Math.max(...documentsGenerated.map((d) => d.value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-4 sm:p-6 shadow-lg shadow-[#ADD8E6]/10"
    >
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#333]">Documents générés</h3>
          <p className="text-[10px] sm:text-xs text-[#999]">Cette semaine</p>
        </div>
        <div className="text-right">
          <p className="text-lg sm:text-xl font-bold text-[#333]">108</p>
          <p className="text-[10px] text-emerald-600 font-medium">+18 docs</p>
        </div>
      </div>

      <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-32 sm:h-40">
        {documentsGenerated.map((d, index) => {
          const barHeight = (d.value / maxValue) * 100;
          return (
            <div key={d.label} className="flex-1 flex flex-col items-center gap-1.5">
              <motion.div
                className="w-full rounded-t-lg sm:rounded-t-xl relative overflow-hidden cursor-pointer group"
                style={{ height: `${barHeight}%`, minHeight: '8px' }}
                initial={{ height: 0 }}
                animate={{ height: `${barHeight}%` }}
                transition={{ delay: 0.3 + index * 0.08, duration: 0.6, ease: 'easeOut' }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#ADD8E6] to-[#98FF98] group-hover:from-[#98FF98] group-hover:to-[#E6E6FA] transition-all duration-300" />
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{ y: ['100%', '-100%'] }}
                  transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
                />
              </motion.div>
              <span className="text-[8px] sm:text-[10px] text-[#999] font-medium">{d.label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default DocumentsChart;
