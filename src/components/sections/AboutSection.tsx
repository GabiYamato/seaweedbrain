'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface AboutData {
  summary: string;
  highlights: string[];
}

export default function AboutSection() {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);

  useEffect(() => {
    fetch('/data/content.json')
      .then(res => res.json())
      .then(data => setAboutData(data.about))
      .catch(err => console.error('Error loading about data:', err));
  }, []);

  if (!aboutData) {
    return <div className="min-h-screen bg-black" />;
  }

  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
            About Me
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              {aboutData.summary}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-semibold text-neon-cyan mb-6">
              Key Achievements
            </h3>
            {aboutData.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3"
              >
                <div className="w-2 h-2 bg-neon-cyan rounded-full mt-3 flex-shrink-0 shadow-neon"></div>
                <p className="text-gray-300">{highlight}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Animated skills preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-semibold text-gray-300 mb-8">
            Core Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Python', 'React', 'TensorFlow', 'Next.js', 'PyTorch', 'Node.js'].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: '0 0 20px #00ffff'
                }}
                className="px-4 py-2 bg-gray-900 border border-neon-cyan/30 rounded-lg text-neon-cyan font-medium hover:border-neon-cyan transition-all duration-300"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
