'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { GraduationCap, Award, FileText } from 'lucide-react';

interface Education {
  id: number;
  institution: string;
  degree: string;
  timeline: string;
  gpa: string;
  achievements: string[];
  researchPapers: {
    title: string;
    conference: string;
    year: string;
    coAuthors: string[];
  }[];
}

interface Leadership {
  id: number;
  event: string;
  role: string;
  description: string;
  timeline: string;
  impact: string;
}

export default function EducationLeadershipSection() {
  const [education, setEducation] = useState<Education[]>([]);
  const [leadership, setLeadership] = useState<Leadership[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/data/education.json').then(res => res.json()),
      fetch('/data/leadership.json').then(res => res.json())
    ]).then(([eduData, leaderData]) => {
      setEducation(eduData);
      setLeadership(leaderData);
    }).catch(err => console.error('Error loading data:', err));
  }, []);

  return (
    <section id="education" className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
            Education & Research
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
        </motion.div>

        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 mb-8 hover:border-neon-cyan/50 transition-all duration-300"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <GraduationCap className="text-neon-cyan" size={24} />
                  <h3 className="text-2xl font-bold text-white">
                    {edu.institution}
                  </h3>
                </div>
                <h4 className="text-xl text-neon-cyan font-semibold mb-2">
                  {edu.degree}
                </h4>
                <div className="flex flex-col md:flex-row md:items-center md:space-x-4 text-gray-400">
                  <span>{edu.timeline}</span>
                  <span className="hidden md:block">•</span>
                  <span>GPA: {edu.gpa}</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="mb-6">
              <h5 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Award className="text-neon-green mr-2" size={20} />
                Achievements
              </h5>
              <div className="grid md:grid-cols-2 gap-3">
                {edu.achievements.map((achievement, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-neon-green rounded-full mt-2 flex-shrink-0 shadow-neon"></div>
                    <span className="text-gray-300">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Research Papers */}
            {edu.researchPapers.length > 0 && (
              <div>
                <h5 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <FileText className="text-neon-purple mr-2" size={20} />
                  Research Publications
                </h5>
                <div className="space-y-4">
                  {edu.researchPapers.map((paper, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-neon-purple/50 transition-colors"
                    >
                      <h6 className="font-semibold text-white mb-2">
                        &ldquo;{paper.title}&rdquo;
                      </h6>
                      <p className="text-neon-purple font-medium mb-1">
                        {paper.conference} • {paper.year}
                      </p>
                      <p className="text-gray-400 text-sm">
                        Co-authors: {paper.coAuthors.join(', ')}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}

        {/* Leadership Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
            Leadership & Activities
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {leadership.map((leader, index) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 0 30px rgba(0, 255, 255, 0.2)'
              }}
              className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 hover:border-neon-cyan/30 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {leader.event}
                  </h3>
                  <h4 className="text-lg text-neon-cyan font-semibold">
                    {leader.role}
                  </h4>
                </div>
                <span className="text-sm text-gray-400 bg-gray-800 px-2 py-1 rounded">
                  {leader.timeline}
                </span>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">
                {leader.description}
              </p>

              <div className="border-t border-gray-700 pt-4">
                <h5 className="text-sm font-semibold text-neon-green mb-2">
                  Impact:
                </h5>
                <p className="text-gray-400 text-sm">
                  {leader.impact}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
