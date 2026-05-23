import { color, motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { details } from 'framer-motion/client'

const moments = [
  {
    phrase: 'Que seu novo ciclo seja leve.',
    detail: 'Como a entrada de uma reta depois de uma curva pesada.',
    color: 'from-racing-blue/10 to-transparent',
    accent: '#2563EB',
  },
  {
    phrase: 'Que seus sonhos acelerem.',
    detail: 'Sem freio de mao. Sem olhar so pelo retrovisor.',
    color: 'from-slate-200/80 to-transparent',
    accent: '#94A3B8',
  },
  {
    phrase: 'Que nunca falte brilho no caminho.',
    detail: 'Aquele brilho que ve nas farol do R34 na noite. Nao apaga.',
    color: 'from-racing-blue/10 to-transparent',
    accent: '#38BDF8',
  },
  {
    phrase: 'e pros seus 18 anos',
    detail: 'Que esse novo ciclo Deus abençoe seu caminho, suas escolhas e sua vida. você é incrivel!!!',
    color: 'from-slate-racing-blue/20 to-transparent',
    accent: '#38BD'
  }
]

export default function MomentsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 px-6 bg-white relative overflow-hidden">

      <div ref={ref} className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-racing-blue" />
            <span className="font-body text-racing-blue text-xs tracking-[0.3em] uppercase">
              Para o novo ciclo
            </span>
            <div className="h-px w-8 bg-racing-blue" />
          </div>
          <h2 className="font-display text-racing-dark-mid" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Tres desejos meus pra você, sem pressa
          </h2>
        </motion.div>

        <div className="flex flex-col gap-8">
          {moments.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.18 }}
              className={`card-hover relative overflow-hidden p-8 md:p-10 ${i % 2 !== 0 ? 'md:ml-16' : ''}`}
              style={{
                background: 'white',
                border: '1px solid #E5E7EB',
                clipPath: i % 2 === 0
                  ? 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)'
                  : 'polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)',
              }}
            >
              {/* Accent line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ background: m.accent }}
              />

              <div className="pl-4">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="font-display text-racing-dark-mid mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', letterSpacing: '0.02em' }}>
                      {m.phrase}
                    </p>
                    <p className="font-body text-racing-dark-mid/50 text-sm leading-relaxed font-light">
                      {m.detail}
                    </p>
                  </div>
                  <ArrowRight size={20} style={{ color: m.accent }} className="flex-shrink-0 mt-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
