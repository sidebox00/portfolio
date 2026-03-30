'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9 },
    },
  }

  const highlights = [
    'AI & Machine Learning Integration',
    'Mobile App Development (Flutter, React Native)',
    'Full-Stack SaaS Solutions',
    'Cloud Architecture & Deployment',
    'Real-time Data Processing',
    'UI/UX Design & Implementation',
  ]

  return (
    <section id="about" ref={ref} className="section-spacing bg-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-40 top-1/2 w-80 h-80 bg-gradient-to-l from-blue-100 to-transparent rounded-full blur-3xl opacity-30" />
      </div>
      
      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-20">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">About Me</span>
            </h2>
            <motion.div 
              className="h-1.5 w-24 bg-gradient-to-r from-gray-900 to-gray-400 rounded-full" 
              initial={{ width: 0 }}
              animate={inView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div variants={itemVariants}>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 font-light">
                I'm a passionate developer with a keen eye for design and a love for building exceptional digital products. With expertise spanning AI, mobile development, and modern web technologies, I create solutions that blend functionality with elegance.
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-12 font-light">
                My journey in tech has been driven by curiosity and a commitment to continuous learning. I believe in writing clean, maintainable code and designing interfaces that users love to interact with.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ x: 8 }}
                    className="flex items-start gap-4 group"
                  >
                    <motion.div 
                      className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-900 to-gray-600 flex items-center justify-center flex-shrink-0 mt-1 group-hover:shadow-lg transition-all duration-300"
                      whileHover={{ scale: 1.2 }}
                    >
                      <span className="w-2.5 h-2.5 bg-white rounded-full" />
                    </motion.div>
                    <span className="text-gray-800 font-semibold">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - Stats */}
            <motion.div variants={itemVariants} className="relative">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '50+', label: 'Projects Completed' },
                  { value: '8+', label: 'Years Experience' },
                  { value: '30+', label: 'Happy Clients' },
                  { value: '15+', label: 'Tech Stack' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -15, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
                    className="p-8 bg-gradient-to-br from-white via-gray-50 to-white rounded-2xl border border-gray-200/50 text-center group hover:border-gray-300 transition-all duration-500 cursor-default"
                  >
                    <motion.div 
                      className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300"
                    >
                      {stat.value}
                    </motion.div>
                    <p className="text-gray-600 font-bold text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
