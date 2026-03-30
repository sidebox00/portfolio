'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  }

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-950 text-white py-16 border-t border-gray-700/50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-l from-purple-900/30 to-transparent rounded-full blur-3xl" />
      </div>
      
      <div className="container-custom relative z-10">
        <motion.div
          variants={footerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid md:grid-cols-3 gap-16 mb-16">
            {/* Brand */}
            <motion.div variants={itemVariants}>
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Omniweb</h3>
              <p className="text-gray-400 leading-relaxed font-light text-lg">
                Premium digital solutions crafted with passion and precision. Building tomorrow's digital experiences today.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
              <ul className="space-y-4">
                {[
                  { label: 'About', href: '#about' },
                  { label: 'Skills', href: '#skills' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-gray-400 hover:text-white transition-all duration-300 relative inline-block group font-medium"
                    >
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-500 rounded-full" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-xl font-bold mb-6 text-white">Connect</h4>
              <div className="flex gap-5">
                {[
                  { name: 'GitHub', url: 'https://github.com' },
                  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/omni-web-38089427b/' },
                  { name: 'Twitter', url: 'https://twitter.com' },
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -5, backgroundColor: 'rgba(255,255,255,0.1)' }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl flex items-center justify-center text-white transition-all duration-300 border border-gray-700 hover:border-gray-600 font-bold text-lg"
                    title={social.name}
                  >
                    {social.name[0]}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div className="border-t border-gray-700/50 pt-10">
            <motion.div
              variants={itemVariants}
              className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm font-light gap-6"
            >
              <p>
                &copy; {currentYear} Omniweb. All rights reserved.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
