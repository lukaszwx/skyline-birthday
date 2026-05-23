import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Gauge } from 'lucide-react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer className="bg-racing-dark py-12 px-6 relative overflow-hidden">

      {/* Top accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-racing-blue to-transparent" />

      {/* Speed lines bg */}
      <div className="speed-lines opacity-20">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="speed-line"
            style={{
              top: `${25 + i * 25}%`,
              '--duration': `${4 + i * 0.8}s`,
              '--delay': `${i * 1.2}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Left */}
          <div className="flex items-center gap-3">
            <Gauge size={16} className="text-racing-blue" />
            <span className="font-display text-white text-xl tracking-widest">
              SKYLINE R34
            </span>
          </div>

          {/* Center */}
          <p className="font-body text-white/40 text-xs tracking-[0.2em] uppercase text-center">
            Espero que tenha gostado
          </p>

          {/* Right */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-racing-blue" />
            <span className="font-body text-white/30 text-xs"><blockquote className='quote'>Eu vivo minha vida um quarto de milha por vez</blockquote></span> <footer>Brian O'conner</footer>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
