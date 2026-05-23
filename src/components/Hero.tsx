import { motion } from 'framer-motion'
import { ChevronDown, Gauge, Star } from 'lucide-react'
import skylineHero from '../assets/skyline-hero.jpg'

// To use video instead, place skyline-live.mp4 in src/assets/
// and swap the background below.
const USE_VIDEO = true

export default function Hero() {
  const scrollToMessage = () => {
    document.getElementById('message')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background */}
      {USE_VIDEO ? (
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/src/assets/skyline-live.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${skylineHero})` }}
        />
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-racing-dark/85 via-racing-dark/60 to-racing-dark/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-racing-dark/80 via-transparent to-transparent" />

      {/* Speed lines */}
      <div className="speed-lines">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="speed-line"
            style={{
              top: `${10 + i * 11}%`,
              '--duration': `${2.5 + i * 0.4}s`,
              '--delay': `${i * 0.5}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Blue accent glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-racing-blue/20 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="h-px w-12 bg-racing-blue" />
          <span className="text-racing-blue-light font-body text-sm tracking-[0.25em] uppercase font-medium">
            Nissan Skyline GT-R R34
          </span>
          <div className="h-px w-12 bg-racing-blue" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-display text-white leading-none mb-4"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)', letterSpacing: '0.02em' }}
        >
          Feliz aniversario<br />
          <span className="text-racing-blue-light">ALICE</span>
        </motion.h1>

        {/* Name */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-white/80 text-xl md:text-2xl font-light tracking-widest mb-2"
        >
          Hoje a estrada é toda sua.
        </motion.p>

        {/* Specs line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-6 mt-8 mb-12 text-white/50 text-sm font-body"
        >
          <span className="flex items-center gap-1.5">
            <Gauge size={14} className="text-racing-blue-light" />
            GTR R34
          </span>
          <div className="w-1 h-1 rounded-full bg-white/30" />
          <span className="flex items-center gap-1.5">
            <Star size={14} className="text-racing-blue-light" />
            RB26DETT
          </span>
          <div className="w-1 h-1 rounded-full bg-white/30" />
          <span>280 CV</span>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          onClick={scrollToMessage}
          className="btn-glow inline-flex items-center gap-3 bg-racing-blue hover:bg-racing-blue-dark text-white font-body font-medium px-8 py-4 text-sm tracking-[0.15em] uppercase transition-colors duration-300"
          style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
        >
          Comecar a surpresa
          <ChevronDown size={16} className="animate-bounce" />
        </motion.button>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-racing-blue to-transparent" />
      </motion.div>
    </section>
  )
}
