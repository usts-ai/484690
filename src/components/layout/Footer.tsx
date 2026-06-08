import { motion } from 'framer-motion';

const Footer = () => {
  const links = [
    { label: 'Mentions légales', href: '#' },
    { label: 'Confidentialité', href: '#' },
    { label: 'CGU', href: '#' },
    { label: 'Support', href: '#' },
  ];

  const socials = [
    { label: 'LinkedIn', icon: 'in' },
    { label: 'Twitter', icon: 'X' },
    { label: 'Instagram', icon: 'ig' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mt-auto overflow-hidden bg-gradient-to-br from-[#333] via-[#2a2a3a] to-[#333] text-white"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#98FF98] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#ADD8E6] rounded-full blur-[100px]" />
      </div>

      <div className="relative px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
                <span className="font-bold text-[#333] text-sm">WB</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">WellBase</h3>
                <p className="text-xs text-white/60">SaaS Santé & Bien-être</p>
              </div>
            </motion.div>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              La plateforme tout-en-un pour les professionnels du bien-être et de l&apos;accompagnement santé.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#98FF98] mb-4">Liens utiles</h4>
            <ul className="space-y-2.5">
              {links.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6, color: '#98FF98' }}
                    className="text-sm text-white/70 hover:text-[#98FF98] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#ADD8E6] mb-4">Réseaux sociaux</h4>
            <div className="flex gap-3">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.15, backgroundColor: 'rgba(152, 255, 152, 0.3)' }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold border border-white/10 hover:border-[#98FF98]/50 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E6E6FA] mb-4">Contact</h4>
            <motion.p
              whileHover={{ x: 4 }}
              className="text-sm text-white/70 mb-2 cursor-default"
            >
              contact@wellbase.fr
            </motion.p>
            <motion.p
              whileHover={{ x: 4 }}
              className="text-sm text-white/70 cursor-default"
            >
              +33 1 23 45 67 89
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-white/50 text-center sm:text-left">
            © 2026 WellBase. Tous droits réservés.
          </p>
          <motion.div
            className="flex items-center gap-2 text-xs text-white/50"
            whileHover={{ scale: 1.02 }}
          >
            <span className="w-2 h-2 rounded-full bg-[#98FF98] animate-pulse" />
            Système opérationnel
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
