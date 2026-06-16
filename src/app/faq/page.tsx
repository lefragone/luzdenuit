'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const preguntas = [
  {
    pregunta: '¿Después de realizar la compra, cuál es el tiempo de entrega de los productos?',
    respuesta: (
      <>
        <p className="mb-1">📍 Medellín: 1 a 2 días hábiles.</p>
        <p className="mb-1">🏙️ Ciudades principales: 2 a 4 días hábiles.</p>
        <p className="">🏞️ Otras ciudades: 3 a 8 días hábiles.</p>
      </>
    ),
  },
  {
    pregunta: '¿Qué debo tener en cuenta al momento de usar las velas Luzdenuit?',
    respuesta: (
      <ul className="list-disc list-inside space-y-1">
        <li>✨ Derretir toda la capa superior de cera en cada uso para evitar túneles.</li>
        <li>✂️ Recorta el pabilo a 6 mm antes de cada encendido.</li>
        <li>⏰ No enciendas por más de 3–4 horas seguidas.</li>
        <li>🔥 Coloca tu vela en superficies estables, lejos de corrientes de aire.</li>
        <li>🚫 Nunca la dejes encendida sin supervisión.</li>
        <li>💡 Tip: usa un espagueti encendido como fósforo largo si la cera está muy baja.</li>
      </ul>
    ),
  },
  {
    pregunta: '¿Cómo elijo el tamaño ideal para mi vela Luzdenuit?',
    respuesta: (
      <ul className="list-disc list-inside space-y-1">
        <li>🕯️ <strong>Vela grande:</strong> Ideal para salas o terrazas. Cubre más espacio con aroma intenso.</li>
        <li>🪔 <strong>Vela mediana:</strong> Perfecta para habitaciones, oficinas o cocinas.</li>
        <li>💡 Consejo: Elige según el tamaño del espacio y la intensidad del aroma que deseas.</li>
      </ul>
    ),
  },
]

export default function PreguntasFrecuentesPage() {
  const [abierta, setAbierta] = useState<number | null>(0)

  const toggle = (index: number) => {
    setAbierta(abierta === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-24 sm:px-8 xl:px-20 max-w-4xl mx-auto mt-[128px]">
      {/* ENCABEZADO */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold font-[family-name:var(--font-rouge-script)]">
          Preguntas Frecuentes ✨
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          Encuentra aquí respuestas a las dudas más comunes sobre nuestras velas y tu experiencia de compra. 
        </p>
      </motion.div>

      {/* PREGUNTAS */}
      <div className="space-y-4">
        {preguntas.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="border border-border rounded-xl bg-card shadow-md"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between px-4 py-4 text-left font-medium text-foreground focus:outline-none"
            >
              {item.pregunta}
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  abierta === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all px-4 pb-4 text-muted-foreground ${
                abierta === index ? 'max-h-screen' : 'max-h-0'
              }`}
            >
              {abierta === index && <div className="mt-2 text-sm">{item.respuesta}</div>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
