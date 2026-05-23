import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Sparkles, Sun, Car } from 'lucide-react'

const cards = [
  {
    icon: Sparkles,
    title: 'Seu estilo',
    desc: 'Unico, marcante e sem esforco. O tipo de presenca que dispensa explicacao, a vibe que você transmite é incrivel!!',
  },
  {
    icon: Zap,
    title: 'Sua energia',
    desc: 'Intensa na medida certa. Aquele motor que nunca apaga, mesmo nas curvas mais fechadas você mantem um sorriso lindo no rosto',
  },
  {
    icon: Sun,
    title: 'Seu dia',
    desc: 'Hoje merece ser celebrado com a mesma potencia e elegancia que voce carrega por ai.',
  },
  {
    icon: Car,
    title: 'Sua paixao pelo R34',
    desc: 'Porque voce entende que existem maquinas e existem obras de arte. O Skyline é as duas coisas.',
  },
]

export default function ReasonCards() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 px-6 bg-racing-silver-light relative overflow-hidden">

      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            #2563EB,
            #2563EB 1px,
            transparent 1px,
            transparent 40px
          )`
        }}
      />

      <div ref={ref} className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-racing-blue" />
            <span className="font-body text-racing-blue text-xs tracking-[0.3em] uppercase">
              Por que esse site existe?
            </span>
            <div className="h-px w-8 bg-racing-blue" />
          </div>
          <h2 className="font-display text-racing-dark-mid" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '0.03em' }}>
            Feito especialmente para voce
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="card-hover glass p-8 group"
                style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 bg-racing-blue/10 flex items-center justify-center group-hover:bg-racing-blue/20 transition-colors duration-300"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}>
                    <Icon size={20} className="text-racing-blue" />
                  </div>
                  <div>
                    <h3 className="font-display text-racing-dark-mid text-2xl tracking-wide mb-2 group-hover:text-racing-blue transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="font-body text-racing-dark-mid/60 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-6 h-px bg-gradient-to-r from-racing-blue/40 to-transparent group-hover:from-racing-blue transition-all duration-500" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
