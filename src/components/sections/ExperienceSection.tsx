'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Experience {
  id: number;
  company: string;
  role: string;
  timeline: string;
  description: string;
  location: string;
  type: string;
}

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    fetch('/data/experience.json')
      .then(res => res.json())
      .then(data => setExperiences(data))
      .catch(err => console.error('Error loading experience data:', err));
  }, []);

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'internship':
        return 'text-neon-cyan border-neon-cyan';
      case 'contract':
        return 'text-neon-purple border-neon-purple';
      case 'research':
        return 'text-neon-green border-neon-green';
      default:
        return 'text-neon-cyan border-neon-cyan';
    }
  };

  return (
    <section id="experience" className="py-20 bg-gray-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
            Experience
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 0 30px rgba(0, 255, 255, 0.3)'
              }}
              className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-neon-cyan/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>
                  <h4 className="text-lg text-neon-cyan font-semibold mb-2">
                    {exp.company}
                  </h4>
                </div>
                <div className="flex flex-col md:items-end space-y-2">
                  <span className={`px-3 py-1 text-sm font-medium border rounded-full ${getTypeColor(exp.type)}`}>
                    {exp.type}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {exp.timeline}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {exp.location}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timeline connector */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon-cyan to-transparent opacity-50 hidden lg:block"></div>
      </div>
    </section>
  );
}
