'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Award, Mail, Phone, MapPin, Linkedin, Github, Twitter, ExternalLink } from 'lucide-react';

interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
}

interface ContactData {
  name: string;
  email: string;
  phone: string;
  location: string;
  social: {
    linkedin: string;
    github: string;
    twitter: string;
    portfolio: string;
  };
  resume: string;
  availability: string;
}

export default function CertificationsContactSection() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [contact, setContact] = useState<ContactData | null>(null);

  useEffect(() => {
    Promise.all([
      fetch('/data/certifications.json').then(res => res.json()),
      fetch('/data/contact.json').then(res => res.json())
    ]).then(([certData, contactData]) => {
      setCertifications(certData);
      setContact(contactData);
    }).catch(err => console.error('Error loading data:', err));
  }, []);

  const socialIcons = {
    linkedin: Linkedin,
    github: Github,
    twitter: Twitter,
    portfolio: ExternalLink,
  };

  return (
    <>
      {/* Certifications Section */}
      <section id="certifications" className="py-20 bg-gray-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              Certifications
            </h2>
            <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 30px rgba(0, 255, 255, 0.3)'
                }}
                className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 text-center hover:border-neon-cyan/50 transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-neon-cyan to-neon-blue rounded-full flex items-center justify-center">
                    <Award className="text-black" size={32} />
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2">
                  {cert.name}
                </h3>
                
                <p className="text-neon-cyan font-semibold mb-2">
                  {cert.issuer}
                </p>
                
                <p className="text-gray-400 text-sm mb-2">
                  {cert.date}
                </p>
                
                <p className="text-gray-500 text-xs">
                  ID: {cert.credentialId}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-neon"></div>
            <p className="text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
              I&apos;m always open to discussing new opportunities, collaborations, or just having a chat about technology and innovation.
            </p>
          </motion.div>

          {contact && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-cyan/20 rounded-lg flex items-center justify-center">
                    <Mail className="text-neon-cyan" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                    <a 
                      href={`mailto:${contact.email}`}
                      className="text-gray-300 hover:text-neon-cyan transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-cyan/20 rounded-lg flex items-center justify-center">
                    <Phone className="text-neon-cyan" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Phone</h3>
                    <a 
                      href={`tel:${contact.phone}`}
                      className="text-gray-300 hover:text-neon-cyan transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-cyan/20 rounded-lg flex items-center justify-center">
                    <MapPin className="text-neon-cyan" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Location</h3>
                    <span className="text-gray-300">{contact.location}</span>
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Connect with me</h3>
                  <div className="flex space-x-4">
                    {Object.entries(contact.social).map(([platform, url]) => {
                      const Icon = socialIcons[platform as keyof typeof socialIcons];
                      return (
                        <motion.a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ 
                            scale: 1.2,
                            boxShadow: '0 0 20px #00ffff'
                          }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:bg-gray-700 transition-all duration-300"
                        >
                          <Icon size={20} />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="pt-6"
                >
                  <span className="inline-flex items-center px-4 py-2 bg-neon-green/20 text-neon-green border border-neon-green/30 rounded-lg text-sm font-medium">
                    {contact.availability}
                  </span>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-6">
                  Send me a message
                </h3>
                
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none transition-colors"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none transition-colors"
                      placeholder="Subject"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: '0 0 30px #00ffff'
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-3 bg-neon-cyan text-black font-semibold rounded-lg hover:bg-neon-cyan/90 transition-all duration-300"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          )}
        </div>

        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-neon-cyan rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: Math.random() * 6 + 4,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      </section>
    </>
  );
}
