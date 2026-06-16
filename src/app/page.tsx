'use client'

import PromoSlider from '@/components/PromoSlider'
import CategoriasDestacadas from '@/components/CategoriasDestacadas'
import ProductosNuevos from '@/components/ProductosNuevos'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <main className="relative z-0 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-[128px] px-4 sm:px-8 xl:px-16 max-w-[1600px] mx-auto space-y-16"
      >
        <PromoSlider />
        <CategoriasDestacadas />
        <ProductosNuevos />
      </motion.div>
    </main>
  )
}
