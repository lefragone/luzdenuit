'use client'

import { useProductosAgrupados } from '@/hooks/useProductosAgrupados'
import ProductoCard from './ProductoCard'
import ProductoModal from './ProductoModal'
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

export default function ProductosNuevos() {
  const { data, loading, error } = useProductosAgrupados()
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  if (loading || error) return null

  const productos = Object.values(data)
    .sort((a: any, b: any) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
    .slice(0, 4)

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = dir === 'left' ? -300 : 300
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' })
    }
  }

  return (
    <section className="w-full px-6 sm:px-10 py-14 max-w-7xl mx-auto">
      <h2 className="text-5xl font-bold mb-8 text-center text-foreground font-[family-name:var(--font-rouge-script)]">
        Lo nuevo ✨
      </h2>

      {/* MOBILE Carrusel con flechas */}
      <div className="relative sm:hidden min-h-[500px]">
        {/* Flechas */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background text-foreground shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:bg-muted p-2 rounded-full transition"
        >
          ←
        </button>
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background text-foreground shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:bg-muted p-2 rounded-full transition"
        >
          →
        </button>

        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar flex gap-4 px-8 snap-x snap-mandatory scroll-smooth"
        >
          {productos.map((prod, i) => (
            <div
              key={i}
              className="snap-center shrink-0 w-[90%] flex justify-center items-stretch"
            >
              <motion.div
                onClick={() => setProductoSeleccionado(prod)}
                whileTap={{ scale: 0.97 }}
                whileHover={{ scale: 1.03 }}
                className="w-full h-full"
              >
                <ProductoCard producto={prod} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP grilla normal */}
      <div className="hidden sm:grid sm:grid-cols-4 gap-6">
        {productos.map((prod, i) => (
          <div
            key={`desktop-${i}`}
            onClick={() => setProductoSeleccionado(prod)}
            className="cursor-pointer"
          >
            <ProductoCard producto={prod} />
          </div>
        ))}
      </div>

      {/* MODAL */}
      {productoSeleccionado && (
        <ProductoModal
          producto={productoSeleccionado}
          abierto={!!productoSeleccionado}
          onClose={() => setProductoSeleccionado(null)}
        />
      )}
    </section>
  )
}
