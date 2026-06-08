import { motion } from 'framer-motion';

const WelcomeHero = () => {

  const words = ['Bienvenue', 'sur', 'votre', 'espace', 'professionnel'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl mb-5 sm:mb-6"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=400&fit=crop"
          alt="Espace bien-être"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#333]/90 via-[#333]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#98FF98]/20 to-transparent" />
      </div>

      <div className="relative px-5 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-14">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#98FF98]/30 backdrop-blur-sm border border-[#98FF98]/40 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#98FF98] animate-pulse" />
            <span className="text-[10px] sm:text-xs font-semibold text-white">Tableau de bord MVP</span>
          </motion.div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 leading-tight">
            {words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="inline-block mr-2 sm:mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xs sm:text-sm text-white/80 leading-relaxed mb-5 sm:mb-6 max-w-lg"
          >
            Gérez vos dossiers clients, automatisez vos documents et bénéficiez d&apos;outils d&apos;aide à la décision — tout en un seul endroit.
          </motion.p>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {['Nouveau dossier', 'Générer un document'].map((action, i) => (
              <motion.button
                key={action}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(152, 255, 152, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  i === 0
                    ? 'bg-[#98FF98] text-[#333] hover:bg-[#7ee87e]'
                    : 'bg-white/20 text-white backdrop-blur-sm border border-white/30 hover:bg-white/30'
                }`}
              >
                {action}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2"
        >
          <div className="w-48 h-48 rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border-2 border-white/20">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop"
              alt="Bien-être"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WelcomeHero;
