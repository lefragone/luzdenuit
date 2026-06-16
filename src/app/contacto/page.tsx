'use client'

import { motion } from 'framer-motion'
import FormularioContacto from './FormularioContacto'
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from 'lucide-react'

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted px-4 py-32">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* ENCABEZADO */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="text-5xl font-extrabold text-foreground leading-tight font-[family-name:var(--font-rouge-script)]">
            Hablemos 💬
          </h1>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            ¿Tienes alguna duda o quieres colaborar con nosotros? Completa el formulario o escríbenos directamente.
          </p>
        </motion.div>

        {/* GRID: formulario + info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* FORMULARIO */}
          <motion.div
            className="bg-card p-8 shadow-xl rounded-3xl border border-border"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <FormularioContacto />
          </motion.div>

          {/* INFORMACIÓN DE CONTACTO + LOGO */}
          <motion.div
            className="bg-card p-8 shadow-xl rounded-3xl border border-border space-y-8 flex flex-col md:flex-row items-center gap-8"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {/* LOGO */}
            <motion.img
              src="/logo.png"
              alt="Logo"
              className="w-48 h-auto object-contain shrink-0 rounded-3xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            />

            {/* INFO */}
            <div className="space-y-8 w-full">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Información de contacto
                </h2>
                <ul className="space-y-4">
                  {[
                    { icon: Phone, label: '+57 319 6791189' },
                    { icon: Mail, label: 'Luzdenuit3@gmail.com' },
                    { icon: MapPin, label: 'Medellín, Colombia' },
                  ].map((item, idx) => (
                    <motion.li
                      key={idx}
                      className="flex items-center gap-4"
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                    >
                      <div className="bg-accent p-2 rounded-full">
                        <item.icon className="text-primary w-5 h-5" />
                      </div>
                      <span className="text-foreground text-base">{item.label}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-foreground mb-2">Síguenos en redes</h3>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, link: 'https://www.facebook.com/profile.php?id=61572037095512' },
                    { icon: Instagram, link: 'https://www.instagram.com/luzdenuitvelas' },
                  ].map(({ icon: Icon, link }, idx) => (
                    <motion.a
                      key={idx}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="transition-transform"
                    >
                      <Icon className="text-primary w-6 h-6" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
