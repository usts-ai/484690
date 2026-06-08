import { motion } from 'framer-motion';
import { activities } from '../../data/mockData';

const ActivityFeed = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-4 sm:p-6 shadow-lg shadow-[#ADD8E6]/10"
    >
      <h3 className="text-sm sm:text-base font-bold text-[#333] mb-4 sm:mb-5">Activité récente</h3>

      <div className="relative">
        <div className="absolute left-[15px] sm:left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-[#98FF98] via-[#ADD8E6] to-transparent" />

        <div className="space-y-4">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-start gap-3 relative"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#E6E6FA] to-[#ADD8E6]/40 flex items-center justify-center text-sm shadow-sm"
              >
                {activity.icon}
              </motion.div>
              <div className="flex-1 pt-0.5">
                <p className="text-xs sm:text-sm font-medium text-[#333]">{activity.action}</p>
                <p className="text-[10px] sm:text-xs text-[#999]">
                  {activity.client} · {activity.time}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityFeed;
