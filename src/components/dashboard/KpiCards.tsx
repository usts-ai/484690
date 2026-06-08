import { motion } from 'framer-motion';
import { kpis } from '../../data/mockData';

const KpiCards = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
      {kpis.map((kpi, index) => (
        <motion.div
          key={kpi.label}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative group overflow-hidden rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-4 sm:p-5 shadow-lg shadow-[#ADD8E6]/10"
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `linear-gradient(135deg, ${kpi.color}20, transparent)` }}
          />
          <div className="relative">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: kpi.color }}
              />
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="text-[10px] sm:text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full"
              >
                {kpi.change}
              </motion.span>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#333] tracking-tight"
            >
              {kpi.value}
            </motion.p>
            <p className="text-[10px] sm:text-xs text-[#666] mt-1 font-medium">{kpi.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default KpiCards;
