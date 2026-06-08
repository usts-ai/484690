import { motion } from 'framer-motion';
import { clientsActivity } from '../../data/mockData';

const ActivityChart = () => {
  const maxValue = Math.max(...clientsActivity.map((d) => d.value));
  const height = 160;

  const points = clientsActivity.map((d, i) => {
    const x = (i / (clientsActivity.length - 1)) * 100;
    const y = height - (d.value / maxValue) * (height - 20);
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `0,${height} ${points} 100,${height}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-4 sm:p-6 shadow-lg shadow-[#ADD8E6]/10"
    >
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#333]">Activité clients</h3>
          <p className="text-[10px] sm:text-xs text-[#999]">Sessions mensuelles</p>
        </div>
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="px-3 py-1 rounded-full bg-[#98FF98]/30 text-[10px] sm:text-xs font-semibold text-[#333]"
        >
          +24% ce semestre
        </motion.div>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 100 ${height}`} className="w-full h-36 sm:h-44" preserveAspectRatio="none">
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#98FF98" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ADD8E6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#98FF98" />
              <stop offset="100%" stopColor="#ADD8E6" />
            </linearGradient>
          </defs>

          <motion.polygon
            points={areaPoints}
            fill="url(#areaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          <motion.polyline
            points={points}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />

          {clientsActivity.map((d, i) => {
            const x = (i / (clientsActivity.length - 1)) * 100;
            const y = height - (d.value / maxValue) * (height - 20);
            return (
              <motion.circle
                key={d.label}
                cx={x}
                cy={y}
                r="2.5"
                fill="#98FF98"
                stroke="white"
                strokeWidth="1"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              />
            );
          })}
        </svg>

        <div className="flex justify-between mt-2 px-1">
          {clientsActivity.map((d) => (
            <span key={d.label} className="text-[9px] sm:text-[10px] text-[#999] font-medium">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityChart;
