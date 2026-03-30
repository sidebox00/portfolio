'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9 },
    },
  }

  const projects = [
    {
      id: 1,
      title: 'AI-Powered Chat Application',
      description: 'A full-stack real-time chat application with AI-powered responses, sentiment analysis, and advanced filtering.',
      technologies: ['Next.js', 'TypeScript', 'OpenAI API', 'WebSocket', 'Tailwind CSS', 'PostgreSQL'],
      image: '/aicoach.jpg',
      links: {
        github: 'https://github.com',
        live: 'https://example.com',
      },
    },
    {
      id: 2,
      title: 'Mobile Fitness Tracker',
      description: 'Cross-platform fitness application with real-time tracking, social features, and personalized AI recommendations.',
      technologies: ['Flutter', 'Firebase', 'Dart', 'Google ML Kit', 'Provider', 'Firestore'],
      image: '/fitness.jpg',
      links: {
        github: 'https://github.com',
        live: 'https://example.com',
      },
    },
    {
      id: 3,
      title: 'SaaS Analytics Dashboard',
      description: 'Premium analytics dashboard with real-time data visualization, custom reporting, and advanced filtering capabilities.',
      technologies: ['React', 'D3.js', 'Node.js', 'MongoDB', 'Redux', 'Chart.js'],
      image: '/saas.jpg',
      links: {
        github: 'https://github.com',
        live: 'https://example.com',
      },
    },
    {
      id: 4,
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.',
      technologies: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'NextAuth'],
      image: '/ecommerce.jpg',
      links: {
        github: 'https://github.com',
        live: 'https://example.com',
      },
    },
    {
      id: 5,
      title: 'Bus school track mobile app',
      description: 'Mobile application for tracking school buses in real-time with live location updates, parent notifications, and student safety features.',
      technologies: ['Flutter', 'Firebase', 'Google Maps API', 'Real-time Database', 'Push Notifications', 'User Authentication'],
      image: '/bustrack.jpg',
      links: {
        github: 'https://github.com',
        live: 'https://example.com',
      },
    },
    {
      id: 6,
      title: 'VTC Mobile App',
      description: 'Ride-sharing mobile application with real-time driver tracking, payment integration, ratings system, and trip history management.',
      technologies: ['React Native', 'Firebase', 'Google Maps API', 'Stripe Payments', 'Real-time Location', 'User Authentication'],
      image: '/vtcmobile.jpg',
      links: {
        github: 'https://github.com',
        live: 'https://example.com',
      },
    },
  ]

  return (
    <section id="projects" ref={ref} className="section-spacing bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 top-1/3 w-80 h-80 bg-gradient-to-r from-purple-100 to-transparent rounded-full blur-3xl opacity-30" />
        <div className="absolute -right-40 bottom-1/3 w-80 h-80 bg-gradient-to-l from-blue-100 to-transparent rounded-full blur-3xl opacity-30" />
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
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <motion.div 
              className="h-1.5 w-24 bg-gradient-to-r from-gray-900 to-gray-400 rounded-full" 
              initial={{ width: 0 }}
              animate={inView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <p className="text-gray-700 mt-8 text-xl font-light max-w-2xl">
              Explore a selection of my latest work showcasing modern design and cutting-edge technology.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -16, boxShadow: '0 40px 80px rgba(0,0,0,0.2)' }}
                className="group rounded-2xl overflow-hidden border border-gray-200/50 hover:border-gray-400 transition-all duration-500 bg-white shadow-sm hover:shadow-2xl"
              >
                {/* Image Container */}
                <div className="relative h-72 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-black/70 flex items-center justify-center gap-4 backdrop-blur-sm"
                  >
                    <motion.a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-4 bg-white/20 hover:bg-white text-white hover:text-gray-900 rounded-xl backdrop-blur-md transition-all duration-300 border border-white/30 hover:border-white"
                    >
                      <Github size={28} />
                    </motion.a>
                    <motion.a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-4 bg-white/20 hover:bg-white text-white hover:text-gray-900 rounded-xl backdrop-blur-md transition-all duration-300 border border-white/30 hover:border-white"
                    >
                      <ExternalLink size={28} />
                    </motion.a>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-8 leading-relaxed line-clamp-2 font-light text-lg">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className="px-4 py-2 text-xs font-bold bg-gradient-to-r from-gray-100 to-gray-50 text-gray-800 rounded-lg hover:from-gray-900 hover:to-gray-800 hover:text-white transition-all duration-300 cursor-default border border-gray-200/50 hover:border-gray-900"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="mt-20 text-center pt-12 border-t border-gray-200/50"
          >
            <p className="text-gray-700 mb-8 text-xl font-light">
              Want to see more of my work or collaborate?
            </p>
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-500 border border-gray-800 hover:border-gray-700"
            >
              View More on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
