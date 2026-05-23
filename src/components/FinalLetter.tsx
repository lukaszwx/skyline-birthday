import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Star } from 'lucide-react'

export default function FinalLetter() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-32 px-6 bg-racing-silver-light relative overflow-hidden">

      {/* Top accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-racing-blue to-transparent" />

      {/* Corner details */}
      <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-racing-blue/30" />
      <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-racing-blue/30" />
      <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-racing-blue/30" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-racing-blue/30" />

      <div ref={ref} className="max-w-2xl mx-auto text-center">

        {/* Icon cluster */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <Star size={16} className="text-racing-blue/40" />
          <div className="w-12 h-px bg-racing-blue" />
          <Heart size={20} className="text-racing-blue" />
          <div className="w-12 h-px bg-racing-blue" />
          <Star size={16} className="text-racing-blue/40" />
        </motion.div>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <span className="font-body text-racing-blue text-xs tracking-[0.3em] uppercase">
            Carta final
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-racing-dark-mid mb-10"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '0.03em' }}
        >
          Feliz Aniversario, <span className='text-racing-blue'>Alice</span>
        </motion.h2>

        {/* Letter text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-body text-racing-dark-mid/70 text-lg leading-[1.9] font-light"
        >
          Que esse novo ciclo venha com paz, conquistas, boas memorias e motivos para sorrir.
          Que voce continue sendo essa pessoa unica, intensa, bonita por dentro e por fora.
          E que a vida te entregue caminhos tao incriveis quanto o som de um Skyline passando a noite nas estradas do japão. Feliz aniversário, Alice, de coração eu te desejo todas as melhores coisas que a vida possa oferecer!
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="my-12 h-px bg-gradient-to-r from-transparent via-racing-blue to-transparent"
        />

        {/* Final badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="inline-flex items-center gap-3 glass px-6 py-3"
          style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
        >
          <div className="w-2 h-2 rounded-full bg-racing-blue animate-pulse" />
          <span className="font-display text-racing-dark-mid text-xl tracking-widest">
            De Lucas para <span className='text-racing-blue'>Alice</span>
          </span>
          <div className="w-2 h-2 rounded-full bg-racing-blue animate-pulse" />
        </motion.div>
      </div>
    </section>
  )
}
