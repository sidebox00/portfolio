'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-20 bg-gradient-to-b from-white via-gray-50 to-white/80">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-200 to-transparent rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-200 to-transparent rounded-full blur-3xl opacity-20" />
      </div>
      
      <div className="container-custom w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          {/* Greeting Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.span 
              className="inline-block px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-50 rounded-full text-sm font-bold text-gray-700 border border-gray-200/50 backdrop-blur-sm"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(229, 231, 235, 0.8)' }}
            >
              ✨ Welcome to my portfolio
            </motion.span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight"
          >
            <span className="gradient-text block">AI Developer &</span>
            <span className="text-gray-900 block mt-3">Mobile Builder</span>
          </motion.h1>

          {/* Profile Section */}
          <motion.div variants={itemVariants} className="mb-12 flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.08, boxShadow: '0 30px 60px rgba(0,0,0,0.2)' }}
              className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-gradient-to-r from-gray-900 to-gray-600 shadow-xl mb-6"
            >
              <img 
                src="/profile.jpeg" 
                alt="ISMAIL BENHSAIN" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                ISMAIL BENHSAIN
              </h2>
              <p className="text-lg md:text-xl font-semibold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Founder & Developer Full Stack
              </p>
            </motion.div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl leading-relaxed font-light"
          >
            Crafting premium digital experiences with cutting-edge technologies. Specializing in AI-driven solutions, mobile apps, and modern SaaS platforms.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 mb-16"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.08, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-500 inline-flex items-center justify-center gap-3 border border-gray-800 hover:border-gray-700"
            >
              View My Work
              <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <ArrowDown size={22} />
              </motion.div>
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.08, boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-gray-900 text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-900 hover:text-white transition-all duration-500"
            >
              Get in Touch
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex gap-6 mb-20"
          >
            {[
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/omni-web-38089427b/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:1omniweb@gmail.com', label: 'Email' },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={idx}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.15, y: -5, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 bg-white border border-gray-200/50 hover:bg-gradient-to-br hover:from-gray-900 hover:to-gray-800 text-gray-900 hover:text-white rounded-xl transition-all duration-500 shadow-sm hover:shadow-xl"
                  title={item.label}
                >
                  <Icon size={24} />
                </motion.a>
              )
            })}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
