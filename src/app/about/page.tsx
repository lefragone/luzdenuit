'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 pt-[140px] pb-24 sm:px-8 xl:px-20 max-w-6xl mx-auto space-y-24">
      {/* ENCABEZADO CON LOGO A LA IZQUIERDA */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col sm:flex-row items-center gap-8 text-left"
      >
        <img
          src="/logo.png"
          alt="Logo Luz de Nuit"
          className="w-40 sm:w-56 h-auto object-contain rounded-3xl"
        />
        <div>
          <h1 className="text-5xl font-bold font-[family-name:var(--font-rouge-script)]">
            Sobre Nosotros ✨
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl ">
            En Luz de Nuit, no solo creamos velas. Creamos rituales, momentos y espacios para ti.
          </p>
        </div>
      </motion.div>

      {/* QUIÉN SOY */}
      <motion.section
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        
        <p className="text-muted-foreground leading-relaxed">
          Luz de Nuit nace del deseo profundo de reconectar con lo esencial. Cada vela es elaborada
          con cariño, intención y materiales naturales para que no solo iluminen tu espacio, sino
          también tu espíritu. Esta tienda es el reflejo de una pasión convertida en propósito, con
          la misión de acompañarte en tus momentos más íntimos y significativos.
        </p>
      </motion.section>

      {/* MISIÓN, VISIÓN, VALORES */}
      <motion.section
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6"
      >
        <div className="bg-card p-6 rounded-xl shadow">
          <h3 className="text-3xl font-semibold mb-2 font-[family-name:var(--font-rouge-script)]">✨ Misión</h3>
          <p className="text-muted-foreground">
            Crear velas artesanales que acompañen momentos de autocuidado, amor y bienestar.
          </p>
        </div>
        <div className="bg-card p-6 rounded-xl shadow">
          <h3 className="text-3xl font-semibold mb-2 font-[family-name:var(--font-rouge-script)]">🔮 Visión</h3>
          <p className="text-muted-foreground">
            Ser reconocida como una marca que transforma espacios y emociones a través de la luz y
            la fragancia.
          </p>
        </div>
        <div className="bg-card p-6 rounded-xl shadow">
          <h3 className="text-3xl font-semibold mb-2 font-[family-name:var(--font-rouge-script)]">🌷 Valores</h3>
          <ul className="text-muted-foreground space-y-1">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" /> Espiritualidad
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" /> Amor por el detalle
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" /> Sostenibilidad
            </li>
          </ul>
        </div>
      </motion.section>

      {/* RITUALES */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center space-y-6"
      >
        <h2 className="text-5xl font-bold font-[family-name:var(--font-rouge-script)]">Rituales con Luz ✨</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Nuestras velas no son solo decoración. Son el detalle que transforma tu espacio en un
          refugio.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-card p-4 rounded-xl shadow-md">
            <p className="text-3xl font-medium font-[family-name:var(--font-rouge-script)]">🛁 Baños relajantes</p>
            <p className="text-sm text-muted-foreground">Velas suaves, agua tibia y silencio.</p>
          </div>
          <div className="bg-card p-4 rounded-xl shadow-md">
            <p className="text-3xl font-medium font-[family-name:var(--font-rouge-script)]">🧘 Meditación y journaling</p>
            <p className="text-sm text-muted-foreground">Crea un santuario interior.</p>
          </div>
          <div className="bg-card p-4 rounded-xl shadow-md">
            <p className="text-3xl font-medium font-[family-name:var(--font-rouge-script)]">🍷 Cenas especiales</p>
            <p className="text-sm text-muted-foreground">Ambiente íntimo y cálido.</p>
          </div>
        </div>
      </motion.section>

      {/* COMPROMISO */}
      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-muted rounded-xl p-6 text-center shadow-md"
      >
        <h3 className="text-3xl font-semibold mb-2 font-[family-name:var(--font-rouge-script)]">Compromiso con el planeta 🌍</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Utilizamos cera vegetal, envases reutilizables y procesos responsables. Porque el amor
          propio también es amor por la Tierra.
        </p>
      </motion.section>

      {/* CTA FINAL */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h3 className="text-xl font-medium mb-2">¿Lista para encender tu momento?</h3>
        <a
          href="/productos"
          className="inline-block mt-4 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold shadow hover:brightness-110 transition"
        >
          Ver colección
        </a>
      </motion.div>
    </div>
  )
}
