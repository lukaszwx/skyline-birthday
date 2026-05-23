import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Wind, Shield, Award } from 'lucide-react'
import skylineHero from '../assets/skyline-hero.jpg'

const specs = [
  { label: 'Motor', value: 'RB26DETT Twin-Turbo' },
  { label: 'Potencia', value: '280 CV (320+ real)' },
  { label: 'Tracao', value: 'ATTESA ET-S AWD' },
  { label: 'Cambio', value: '6 marchas manual' },
]

export default function SkylineSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-0 relative overflow-hidden bg-racing-dark">

      {/* Car image full bleed */}
      <div className="relative h-[70vh] min-h-[500px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${skylineHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-racing-dark via-racing-dark/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-racing-dark via-transparent to-racing-dark/40" />

        {/* Speed lines over image */}
        <div className="speed-lines opacity-60">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="speed-line"
              style={{
                top: `${20 + i * 14}%`,
                '--duration': `${3 + i * 0.5}s`,
                '--delay': `${i * 0.7}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/* Left content */}
        <div ref={ref} className="absolute inset-0 flex items-center px-8 md:px-16 lg:px-24">
          <div className="max-w-xl">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-racing-blue-light" />
              <span className="font-body text-racing-blue-light text-xs tracking-[0.3em] uppercase">
                Nissan Skyline GT-R34
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-display text-white leading-none mb-6"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', letterSpacing: '0.03em' }}
            >
              BNR34<br />
              <span className="text-racing-blue-light">Skyline</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-white/70 text-base leading-relaxed font-light mb-10"
            >
              O R34 nao esta aqui so por estetica. Ele representa presenca, forca, personalidade e aquele tipo de beleza que chama atencao sem precisar pedir licenca. E é claro, ele lembra nosso eterno <span className='text-racing-blue'>Brian O'Conner</span>
            </motion.p>

            {/* Icons row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex gap-6"
            >
              {[
                { Icon: Wind, label: 'Twin-Turbo' },
                { Icon: Shield, label: 'AWD' },
                { Icon: Award, label: 'Lenda' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 glass-dark flex items-center justify-center">
                    <Icon size={16} className="text-racing-blue-light" />
                  </div>
                  <span className="font-body text-white/50 text-xs tracking-widest uppercase">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Specs bar */}
      <div className="bg-racing-dark border-t border-racing-blue/20 px-8 md:px-16 py-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className="flex flex-col gap-1"
            >
              <span className="font-body text-white/30 text-xs tracking-[0.2em] uppercase">{spec.label}</span>
              <span className="font-display text-white text-lg tracking-wider">{spec.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
