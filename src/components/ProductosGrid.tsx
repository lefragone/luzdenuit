'use client'

import { useProductosAgrupados } from '@/hooks/useProductosAgrupados'
import ProductoCard from './ProductoCard'
import FiltroSidebar from './FiltroSidebar'
import ProductoModal from './ProductoModal'
import { useEffect, useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

type Filtros = {
  categorias: string[]
  fragancias: string[]
  colores: string[]
  precioMin: number | null
  precioMax: number | null
  descuento: boolean | null
  gramosMin: number | null
  gramosMax: number | null
  busqueda: string
}

export default function ProductosGrid() {
  const { data, loading, error } = useProductosAgrupados()
  const productosOriginal = Object.values(data)
  const searchParams = useSearchParams()
  const router = useRouter()

  const [productosFiltrados, setProductosFiltrados] = useState<any[]>([])
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [mostrarFiltrosMobile, setMostrarFiltrosMobile] = useState(false)
  const [orden, setOrden] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)
  const productosRef = useRef<HTMLDivElement>(null)
  const productosPorPagina = 6

  const getFiltrosDesdeURL = (): Filtros => ({
    categorias: searchParams.getAll('categoria'),
    fragancias: searchParams.getAll('fragancia'),
    colores: searchParams.getAll('color'),
    precioMin: searchParams.get('precioMin') ? parseInt(searchParams.get('precioMin')!) : null,
    precioMax: searchParams.get('precioMax') ? parseInt(searchParams.get('precioMax')!) : null,
    descuento: searchParams.get('descuento') === 'true' ? true : null,
    gramosMin: searchParams.get('gramosMin') ? parseInt(searchParams.get('gramosMin')!) : null,
    gramosMax: searchParams.get('gramosMax') ? parseInt(searchParams.get('gramosMax')!) : null,
    busqueda: searchParams.get('busqueda') ?? '',
  })

  const aplicarFiltros = (filtros: Filtros, nuevoOrden = orden, nuevaPagina = 1) => {
    const {
      categorias, fragancias, colores,
      precioMin, precioMax, descuento,
      gramosMin, gramosMax, busqueda
    } = filtros

    const filtrados = productosOriginal.filter((prod: any) => {
      const nombreMatch = prod.Nombre.toLowerCase().includes(busqueda.toLowerCase())
      const matchCategoria = categorias.length === 0 || categorias.includes(prod.categoria)
      const matchFragancia = fragancias.length === 0 || fragancias.includes(prod.fragancia)
      const matchColor = colores.length === 0 || prod.colores.some((c: string) => colores.includes(c))
      const precio = parseFloat(prod.preciofinal)
      const matchPrecio = (!precioMin || precio >= precioMin) && (!precioMax || precio <= precioMax)
      const gramos = parseInt(prod.gramos)
      const matchGramos = (!gramosMin || gramos >= gramosMin) && (!gramosMax || gramos <= gramosMax)
      const tieneDescuento = parseFloat(prod.descuento) > 0
      const matchDescuento = descuento === null || (descuento && tieneDescuento)

      return nombreMatch && matchCategoria && matchFragancia && matchColor && matchPrecio && matchGramos && matchDescuento
    })

    setProductosFiltrados(filtrarOrden(filtrados, nuevoOrden))
    setPaginaActual(nuevaPagina)
  }

  const filtrarOrden = (productos: any[], orden: string) => {
    const copia = [...productos]
    switch (orden) {
      case 'reciente':
        return copia.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
      case 'antiguo':
        return copia.sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
      case 'menor':
        return copia.sort((a, b) => parseFloat(a.preciofinal) - parseFloat(b.preciofinal))
      case 'mayor':
        return copia.sort((a, b) => parseFloat(b.preciofinal) - parseFloat(a.preciofinal))
      default:
        return copia
    }
  }

  const cambiarPagina = (pagina: number) => {
    setPaginaActual(pagina)
    setTimeout(() => {
      productosRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleOrdenChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevoOrden = e.target.value
    setOrden(nuevoOrden)
    aplicarFiltros(getFiltrosDesdeURL(), nuevoOrden)
  }

  useEffect(() => {
    if (productosOriginal.length === 0) return
    const filtros = getFiltrosDesdeURL()
    aplicarFiltros(filtros, orden)
  }, [JSON.stringify(productosOriginal), searchParams.toString(), orden])

  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina)
  const indiceInicial = (paginaActual - 1) * productosPorPagina
  const productosPaginados = productosFiltrados.slice(indiceInicial, indiceInicial + productosPorPagina)

  if (loading) return <p className="text-center text-muted-foreground">Cargando productos...</p>
  if (error) return <p className="text-center text-destructive">{error}</p>

  return (
    <motion.div
      className="flex flex-col gap-4 p-4 max-w-7xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div className="mt-12 sm:mt-16">
  <h1 className="text-5xl font-bold text-foreground font-[family-name:var(--font-rouge-script)]">
    Nuestros Productos ✨
  </h1>

  {/* BOTONES DE CATÁLOGO */}
  <div className="mt-6 flex flex-wrap gap-4">
    <a
      href="/CATALOGO_NICHO.pdf"
      download
      className="px-5 py-2 rounded-full text-sm font-medium border border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground transition"
    >
      Descargar Catálogo Nicho
    </a>
    <a
      href="/CATALOGO_TRADICIONALES.pdf"
      download
      className="px-5 py-2 rounded-full text-sm font-medium border border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground transition"
    >
      Descargar Catálogo Tradicionales
    </a>
  </div>
</div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setMostrarFiltrosMobile(!mostrarFiltrosMobile)}
            className="sm:hidden px-4 py-1 border border-border text-sm rounded-lg text-foreground bg-background"
          >
            {mostrarFiltrosMobile ? 'Ocultar filtros' : 'Mostrar filtros'}
          </button>
          <select
            value={orden}
            onChange={handleOrdenChange}
            className="text-sm border border-border p-1 rounded bg-background text-foreground"
          >
            <option value="">Sin orden</option>
            <option value="reciente">Más reciente → más antiguo</option>
            <option value="antiguo">Más antiguo → más reciente</option>
            <option value="menor">Precio: menor → mayor</option>
            <option value="mayor">Precio: mayor → menor</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="w-full sm:w-60">
          <div className={`sm:block ${mostrarFiltrosMobile ? 'block' : 'hidden'}`}>
            <FiltroSidebar productos={productosOriginal} />
          </div>
        </div>

        <div className="w-full">
          <div
            ref={productosRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {productosPaginados.length === 0 ? (
              <p className="text-center text-muted-foreground col-span-full">
                No se encontraron productos con esos filtros.
              </p>
            ) : (
              <AnimatePresence>
                {productosPaginados.map((prod, i) => (
                  <motion.div
                    key={i}
                    onClick={() => setProductoSeleccionado(prod)}
                    className="cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <ProductoCard producto={prod} />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {totalPaginas > 1 && (
            <div className="flex justify-center mt-10 gap-2 flex-wrap">
              <button
                onClick={() => cambiarPagina(paginaActual - 1)}
                disabled={paginaActual === 1}
                className="px-3 py-1 rounded border border-border text-sm text-foreground bg-background disabled:opacity-50"
              >
                ← Anterior
              </button>
              {Array.from({ length: totalPaginas }, (_, i) => (
                <button
                  key={i}
                  onClick={() => cambiarPagina(i + 1)}
                  className={`px-3 py-1 rounded border border-border text-sm ${
                    paginaActual === i + 1
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background text-foreground'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => cambiarPagina(paginaActual + 1)}
                disabled={paginaActual === totalPaginas}
                className="px-3 py-1 rounded border border-border text-sm text-foreground bg-background disabled:opacity-50"
              >
                Siguiente →
              </button>
            </div>
          )}
        </div>
      </div>

      {productoSeleccionado && (
        <ProductoModal
          producto={productoSeleccionado}
          abierto={!!productoSeleccionado}
          onClose={() => setProductoSeleccionado(null)}
        />
      )}
    </motion.div>
  )
}
