'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Skills() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  }

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vue.js'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'REST API', 'GraphQL'],
    },
    {
      title: 'Mobile',
      skills: ['Flutter', 'React Native', 'Firebase', 'Native iOS', 'Android', 'Dart'],
    },
    {
      title: 'AI/ML',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'NLP', 'Computer Vision'],
    },
    {
      title: 'DevOps',
      skills: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'CI/CD', 'Vercel'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'Figma', 'Postman', 'VS Code', 'Jira', 'Notion'],
    },
  ]

  return (
    <section id="skills" ref={ref} className="section-spacing bg-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-1/4 top-1/2 w-96 h-96 bg-gradient-to-r from-green-100 to-transparent rounded-full blur-3xl opacity-20" />
        <div className="absolute -right-1/4 bottom-1/4 w-96 h-96 bg-gradient-to-l from-yellow-100 to-transparent rounded-full blur-3xl opacity-20" />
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
              <span className="gradient-text">Skills & Expertise</span>
            </h2>
            <motion.div 
              className="h-1.5 w-24 bg-gradient-to-r from-gray-900 to-gray-400 rounded-full" 
              initial={{ width: 0 }}
              animate={inView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
                className="p-10 bg-gradient-to-br from-white via-gray-50 to-white rounded-2xl border border-gray-200/50 hover:border-gray-300 transition-all duration-500 cursor-default group"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-8 group-hover:text-gray-700 transition-colors duration-300">{category.title}</h3>
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: (categoryIndex * 0.08) + (skillIndex * 0.05), duration: 0.6 }}
                      whileHover={{ scale: 1.15, y: -5, boxShadow: '0 10px 25px rgba(0,0,0,0.15)' }}
                      className="px-5 py-3 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-800 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer border border-gray-200/50 hover:from-gray-900 hover:to-gray-800 hover:text-white hover:border-gray-800"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-20 text-center pt-12 border-t border-gray-200/50"
          >
            <p className="text-gray-700 mb-8 text-xl font-light">And many more technologies and frameworks...</p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.08, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-500 border border-gray-800 hover:border-gray-700"
            >
              Let's Work Together
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
