'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, Mail, Loader } from 'lucide-react'

export default function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setIsLoading(false)

    setTimeout(() => {
      setSubmitted(false)
    }, 5000)
  }

  return (
    <section id="contact" ref={ref} className="section-spacing bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-32 top-1/4 w-96 h-96 bg-gradient-to-l from-red-100 to-transparent rounded-full blur-3xl opacity-30" />
      </div>
      
      <div className="container-custom max-w-4xl relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">Get in Touch</span>
            </h2>
            <motion.div 
              className="h-1.5 w-24 bg-gradient-to-r from-gray-900 to-gray-400 rounded-full mx-auto" 
              initial={{ width: 0 }}
              animate={inView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <p className="text-gray-700 mt-8 text-xl font-light max-w-2xl mx-auto">
              Have an exciting project in mind? Let's discuss how we can work together to bring your vision to life.
            </p>
          </motion.div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
              className="p-10 bg-white rounded-2xl border border-gray-200/50 flex flex-col items-center text-center transition-all duration-500 group hover:border-gray-300"
            >
              <motion.div 
                className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:from-gray-900 group-hover:to-gray-800 transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Mail size={40} className="text-gray-900 group-hover:text-white transition-colors duration-300" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Email</h3>
              <p className="text-gray-600 mb-6 font-light">Direct and fast communication</p>
              <a
                href="mailto:1omniweb@gmail.com"
                className="text-gray-900 font-bold hover:text-gray-700 transition-colors duration-300 text-lg"
              >
                1omniweb@gmail.com
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
              className="p-10 bg-white rounded-2xl border border-gray-200/50 flex flex-col items-center text-center transition-all duration-500 group hover:border-gray-300"
            >
              <motion.div 
                className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:from-gray-900 group-hover:to-gray-800 transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Send size={40} className="text-gray-900 group-hover:text-white transition-colors duration-300" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Contact Form</h3>
              <p className="text-gray-600 mb-6 font-light">Send me a message directly</p>
              <span className="text-gray-900 font-bold text-sm">Fill the form below</span>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="bg-white p-12 rounded-2xl border border-gray-200/50 shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <div className="grid md:grid-cols-2 gap-7 mb-7">
              {/* Name Field */}
              <motion.div className="relative">
                <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-3">
                  Name
                </label>
                <motion.input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-6 py-4 border border-gray-200/50 rounded-xl bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-gray-50 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/20 transition-all duration-300 font-medium"
                />
              </motion.div>

              {/* Email Field */}
              <motion.div className="relative">
                <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-3">
                  Email
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-6 py-4 border border-gray-200/50 rounded-xl bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-gray-50 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/20 transition-all duration-300 font-medium"
                />
              </motion.div>
            </div>

            {/* Message Field */}
            <motion.div className="relative mb-10">
              <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-3">
                Message
              </label>
              <motion.textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
                rows={6}
                whileFocus={{ scale: 1.02 }}
                className="w-full px-6 py-4 border border-gray-200/50 rounded-xl bg-gradient-to-br from-gray-50 to-white focus:from-white focus:to-gray-50 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/20 transition-all duration-300 resize-none font-medium"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-10 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-bold text-lg hover:shadow-2xl disabled:opacity-70 transition-all duration-500 flex items-center justify-center gap-3 border border-gray-800 hover:border-gray-700"
            >
              {isLoading ? (
                <>
                  <Loader size={22} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={22} />
                  Send Message
                </>
              )}
            </motion.button>

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/50 rounded-xl text-center"
              >
                <p className="text-green-800 font-bold text-lg">
                  ✓ Thanks for reaching out! I'll be in touch soon.
                </p>
              </motion.div>
            )}
          </motion.form>

          {/* Additional Contact Info */}
          <motion.div variants={itemVariants} className="mt-16 text-center">
            <p className="text-gray-700 mb-8 text-lg font-light">
              Prefer a quicker response? Connect with me on social media:
            </p>
            <div className="flex justify-center gap-6">
              {[
                { name: 'GitHub', url: 'https://github.com' },
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/omni-web-38089427b/' },
                { name: 'Twitter', url: 'https://twitter.com' },
              ].map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -5 }}
                  className="text-gray-700 hover:text-gray-900 font-bold text-lg transition-colors duration-300"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
