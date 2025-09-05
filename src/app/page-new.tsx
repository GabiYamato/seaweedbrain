'use client';

import { motion } from 'framer-motion';
import MouseTrail from '@/components/MouseTrail';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import EducationLeadershipSection from '@/components/sections/EducationLeadershipSection';
import CertificationsContactSection from '@/components/sections/CertificationsContactSection';

export default function Home() {
  return (
    <div className="relative">
      <MouseTrail />
      <Navigation />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationLeadershipSection />
        <CertificationsContactSection />
      </motion.main>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400"
          >
            © 2024 Ryan Gabriel. Built with Next.js, TailwindCSS, and Framer Motion.
          </motion.p>
        </div>
      </footer>
    </div>
  );
}
