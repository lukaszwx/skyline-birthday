import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote } from 'lucide-react'

export default function MessageSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="message" className="relative py-32 px-6 bg-white overflow-hidden">

      {/* Background detail */}
      <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-racing-blue/20 to-transparent ml-12 hidden md:block" />
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-racing-blue/10 to-transparent mr-12 hidden md:block" />

      {/* Blue glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-racing-blue blur-sm" />

      <div ref={ref} className="max-w-3xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-racing-blue" />
          <span className="font-body text-racing-blue text-xs tracking-[0.3em] uppercase font-medium">
            Uma mensagem <span className='text-blue-racing'>Minha</span> para voce
          </span>
        </motion.div>

        {/* Quote icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <Quote size={32} className="text-racing-blue/30" />
        </motion.div>

        {/* Message text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-body text-racing-dark-mid text-xl md:text-2xl leading-relaxed font-light"
        >
          Algumas pessoas passam pela vida como carros raros: deixam presenca, estilo e uma marca impossivel de esquecer.
          <span className='text-racing-blue-light'>Você é uma delas.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="my-8 divider-racing"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="font-body text-racing-dark-mid/70 text-lg md:text-xl leading-relaxed font-light"
        >
          Hoje e o seu dia, e eu quis criar algo que combinasse com uma das coisas que voce admira: velocidade, beleza, personalidade e aquele Skyline que parece ter saido do proprio filme de<span className='text-[#FF0033]'> Velozes e Furiosos</span>.
        </motion.p>

        {/* Signature detail */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-14 flex items-center gap-4"
        >
          <div className="flex flex-col gap-1">
            <div className="w-24 h-px bg-racing-blue" />
            <div className="w-12 h-px bg-racing-blue/40" />
          </div>
          <span className="font-display text-racing-blue text-2xl tracking-wider">
            GT-R R34
          </span>
        </motion.div>
      </div>
    </section>
  )
}
