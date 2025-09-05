'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SkillsData {
  categories: {
    [key: string]: string[];
  };
}

export default function SkillsSection() {
  const [skillsData, setSkillsData] = useState<SkillsData | null>(null);

  useEffect(() => {
    fetch('/data/skills.json')
      .then(res => res.json())
      .then(data => setSkillsData(data))
      .catch(err => console.error('Error loading skills data:', err));
  }, []);

  const getCategoryColor = (category: string) => {
    const colors = {
      'Languages': 'neon-cyan',
      'Frameworks': 'neon-purple',
      'Databases': 'neon-green',
      'Tools': 'neon-blue',
      'Core Areas': 'neon-pink',
    };
    return colors[category as keyof typeof colors] || 'neon-cyan';
  };

  const getCategoryGradient = (category: string) => {
    const gradients = {
      'Languages': 'from-cyan-500 to-blue-500',
      'Frameworks': 'from-purple-500 to-pink-500',
      'Databases': 'from-green-500 to-emerald-500',
      'Tools': 'from-blue-500 to-indigo-500',
      'Core Areas': 'from-pink-500 to-rose-500',
    };
    return gradients[category as keyof typeof gradients] || 'from-cyan-500 to-blue-500';
  };

  if (!skillsData) {
    return <div className="min-h-screen bg-black" />;
  }

  return (
    <section id="skills" className="py-20 bg-gray-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(skillsData.categories).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.h3
                className={`text-2xl font-bold mb-6 text-${getCategoryColor(category)}`}
                whileInView={{ 
                  textShadow: '0 0 20px currentColor'
                }}
                transition={{ duration: 0.5 }}
              >
                {category}
              </motion.h3>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: categoryIndex * 0.2 + skillIndex * 0.05 
                    }}
                    viewport={{ once: true }}
                    whileHover={{ 
                      scale: 1.1,
                      rotateY: 10,
                      boxShadow: `0 0 30px ${getCategoryColor(category) === 'neon-cyan' ? '#00ffff' : 
                        getCategoryColor(category) === 'neon-purple' ? '#8000ff' :
                        getCategoryColor(category) === 'neon-green' ? '#00ff80' :
                        getCategoryColor(category) === 'neon-blue' ? '#0080ff' : '#ff00ff'}`
                    }}
                    className={`
                      relative p-4 rounded-xl border border-gray-800 
                      bg-gradient-to-br ${getCategoryGradient(category)} 
                      bg-opacity-10 backdrop-blur-sm
                      hover:border-${getCategoryColor(category)} 
                      transition-all duration-300 cursor-pointer
                      group
                    `}
                  >
                    <div className="text-center">
                      <span className="text-white font-medium text-sm">
                        {skill}
                      </span>
                    </div>

                    {/* Glowing effect on hover */}
                    <motion.div
                      className={`
                        absolute inset-0 rounded-xl bg-gradient-to-br ${getCategoryGradient(category)}
                        opacity-0 group-hover:opacity-20 transition-opacity duration-300
                      `}
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.2 }}
                    />

                    {/* Particle effect */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      whileHover={{
                        background: [
                          'radial-gradient(circle at 0% 0%, transparent 50%, rgba(0,255,255,0.1) 100%)',
                          'radial-gradient(circle at 100% 100%, transparent 50%, rgba(0,255,255,0.1) 100%)',
                          'radial-gradient(circle at 0% 100%, transparent 50%, rgba(0,255,255,0.1) 100%)',
                          'radial-gradient(circle at 100% 0%, transparent 50%, rgba(0,255,255,0.1) 100%)',
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Category separator */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1, delay: categoryIndex * 0.2 + 0.5 }}
                viewport={{ once: true }}
                className={`h-px bg-gradient-to-r from-transparent via-${getCategoryColor(category)} to-transparent mt-8 opacity-30`}
              />
            </motion.div>
          ))}
        </div>

        {/* Floating skill particles background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-neon-cyan rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
