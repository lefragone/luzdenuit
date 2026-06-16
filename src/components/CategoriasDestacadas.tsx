'use client'

import { useProductosAgrupados } from '@/hooks/useProductosAgrupados'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function CategoriasDestacadas() {
  const { data, loading, error } = useProductosAgrupados()
  const [index, setIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (loading || error) return null

  const categoriasMap: Record<string, { nombre: string; imagen: string; cantidad: number }> = {}

  Object.values(data).forEach((producto: any) => {
    const cat = producto.categoria
    if (!categoriasMap[cat]) {
      categoriasMap[cat] = {
        nombre: cat,
        imagen: producto.imagenes[0],
        cantidad: 1,
      }
    } else {
      categoriasMap[cat].cantidad += 1
    }
  })

  const categorias = Object.values(categoriasMap)
  const visibleCount = isMobile ? 2 : 4

  const next = () => {
    setIndex((prev) => (prev + 1) % categorias.length)
  }

  const prev = () => {
    setIndex((prev) => (prev - 1 + categorias.length) % categorias.length)
  }

  const getVisibles = () => {
    const visibles = []
    for (let i = 0; i < visibleCount; i++) {
      const current = (index + i) % categorias.length
      visibles.push(categorias[current])
    }
    return visibles
  }

  return (
    <section className="w-full px-6 sm:px-10 py-14 max-w-7xl mx-auto">
      <h2 className="text-5xl font-bold mb-8 text-center text-foreground font-[family-name:var(--font-rouge-script)]">
        Nuestras categorías ✨
      </h2>

      <div className="relative flex items-center justify-center gap-4">
        <button
          onClick={prev}
          className="bg-background text-foreground shadow p-3 rounded-full z-10 hover:bg-muted transition"
        >
          ←
        </button>

        <div
          className={`w-full max-w-6xl flex ${
            isMobile
              ? 'overflow-x-auto no-scrollbar gap-4 px-2 pr-6'
              : 'justify-center gap-6'
          }`}
        >
          {getVisibles().map((cat) => (
            <motion.div
              key={cat.nombre}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              className={`${
                isMobile ? 'min-w-[85%] max-w-[85%]' : 'w-full max-w-[270px]'
              } flex-shrink-0`}
            >
              <Link
                href={{
                  pathname: '/productos',
                  query: { categoria: cat.nombre },
                }}
                className="block bg-card rounded-3xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all duration-300"
              >
                <div className="h-60 w-full overflow-hidden">
                  <img
                    src={cat.imagen}
                    alt={cat.nombre}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-foreground ">{cat.nombre}</h3>
                  <p className="text-sm text-muted-foreground ">
                    {cat.cantidad} productos
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <button
          onClick={next}
          className="bg-background text-foreground shadow p-3 rounded-full z-10 hover:bg-muted transition"
        >
          →
        </button>
      </div>
    </section>
  )
}
