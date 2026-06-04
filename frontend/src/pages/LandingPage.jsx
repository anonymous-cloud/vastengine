import { motion } from 'framer-motion'
import HeroSection from '@/components/sections/HeroSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import ArchitectureSection from '@/components/sections/ArchitectureSection'
import RoadmapSection from '@/components/sections/RoadmapSection'
import { AboutSection, ContactSection } from '@/components/sections/AboutContact'

export default function LandingPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <FeaturesSection />
      <ArchitectureSection />
      <RoadmapSection />
      <AboutSection />
      <ContactSection />
    </motion.div>
  )
}
