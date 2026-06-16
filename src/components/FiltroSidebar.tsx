'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'
import { Slider } from '@/components/ui/slider'

interface FiltroSidebarProps {
  productos: any[]
}

export default function FiltroSidebar({ productos }: FiltroSidebarProps) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [filtroCategorias, setFiltroCategorias] = useState<string[]>([])
  const [filtroFragancias, setFiltroFragancias] = useState<string[]>([])
  const [filtroColores, setFiltroColores] = useState<string[]>([])
  const [precioMin, setPrecioMin] = useState<number | null>(null)
  const [precioMax, setPrecioMax] = useState<number | null>(null)
  const [gramosMin, setGramosMin] = useState<number | null>(null)
  const [gramosMax, setGramosMax] = useState<number | null>(null)
  const [busqueda, setBusqueda] = useState<string>('')
  const [descuento, setDescuento] = useState<boolean | null>(null)

  const [precioSlider, setPrecioSlider] = useState<number[]>([0, 100000])
  const [gramosSlider, setGramosSlider] = useState<number[]>([0, 1000])

  const [categorias, setCategorias] = useState<{ nombre: string; cantidad: number }[]>([])
  const [fragancias, setFragancias] = useState<{ nombre: string; cantidad: number }[]>([])
  const [colores, setColores] = useState<string[]>([])

  const [yaMontado, setYaMontado] = useState(false)

  useEffect(() => {
    const contar = (campo: string) => {
      const contador: Record<string, number> = {}
      productos.forEach((p) => {
        const valor = p[campo]
        if (valor) {
          contador[valor] = (contador[valor] || 0) + 1
        }
      })
      return Object.entries(contador).map(([nombre, cantidad]) => ({ nombre, cantidad }))
    }

    setCategorias(contar('categoria'))
    setFragancias(contar('fragancia'))
    setColores([...new Set(productos.flatMap((p) => p.colores).filter(Boolean))])
  }, [productos])

  useEffect(() => {
    if (!yaMontado) {
      setYaMontado(true)
      return
    }

    const algunFiltroActivo =
      filtroCategorias.length > 0 ||
      filtroFragancias.length > 0 ||
      filtroColores.length > 0 ||
      precioMin !== null ||
      precioMax !== null ||
      gramosMin !== null ||
      gramosMax !== null ||
      descuento !== null ||
      busqueda.trim() !== ''

    if (!algunFiltroActivo) return

    const params = new URLSearchParams()
    filtroCategorias.forEach((c) => params.append('categoria', c))
    filtroFragancias.forEach((f) => params.append('fragancia', f))
    filtroColores.forEach((c) => params.append('color', c))
    if (precioMin !== null) params.set('precioMin', precioMin.toString())
    if (precioMax !== null) params.set('precioMax', precioMax.toString())
    if (gramosMin !== null) params.set('gramosMin', gramosMin.toString())
    if (gramosMax !== null) params.set('gramosMax', gramosMax.toString())
    if (descuento !== null) params.set('descuento', descuento.toString())
    if (busqueda.trim()) params.set('busqueda', busqueda.trim())

    router.push(`?${params.toString()}`)
  }, [
    filtroCategorias,
    filtroFragancias,
    filtroColores,
    precioMin,
    precioMax,
    gramosMin,
    gramosMax,
    descuento,
    busqueda,
  ])

  useEffect(() => {
    setPrecioSlider([precioMin ?? 0, precioMax ?? 100000])
    setGramosSlider([gramosMin ?? 0, gramosMax ?? 1000])
  }, [precioMin, precioMax, gramosMin, gramosMax])

  const toggleFiltro = (
    valor: string,
    lista: string[],
    setLista: (v: string[]) => void
  ) => {
    setLista(lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor])
  }

  const limpiarFiltros = () => {
    setFiltroCategorias([])
    setFiltroFragancias([])
    setFiltroColores([])
    setPrecioMin(null)
    setPrecioMax(null)
    setGramosMin(null)
    setGramosMax(null)
    setDescuento(null)
    setBusqueda('')
    router.push('/productos')
  }

  return (
    <aside className="w-full sm:w-60 p-4 bg-card border border-border rounded-xl shadow-md space-y-6 mb-6 sm:mb-0">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-foreground font-[family-name:var(--font-rouge-script)]">Filtros</h2>
        <button
          onClick={limpiarFiltros}
          title="Limpiar filtros"
          className="text-muted-foreground hover:text-destructive transition p-1 rounded hover:bg-muted"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar producto..."
        className="w-full p-2 border border-border rounded-lg text-sm bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Categorías */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Categoría</h3>
        <div className="space-y-1">
          {categorias.map(({ nombre, cantidad }) => (
            <label key={nombre} className="flex justify-between items-center text-sm text-foreground cursor-pointer hover:bg-muted rounded px-2 py-1 transition">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filtroCategorias.includes(nombre)}
                  onChange={() => toggleFiltro(nombre, filtroCategorias, setFiltroCategorias)}
                />
                {nombre}
              </div>
              <span className="text-xs text-muted-foreground">({cantidad})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Fragancias */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Fragancia</h3>
        <div className="space-y-1">
          {fragancias.map(({ nombre, cantidad }) => (
            <label key={nombre} className="flex justify-between items-center text-sm text-foreground cursor-pointer hover:bg-muted rounded px-2 py-1 transition">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filtroFragancias.includes(nombre)}
                  onChange={() => toggleFiltro(nombre, filtroFragancias, setFiltroFragancias)}
                />
                {nombre}
              </div>
              <span className="text-xs text-muted-foreground">({cantidad})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Colores */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Color</h3>
        <div className="flex flex-wrap gap-2">
          {colores.map((color) => (
            <button
              key={color}
              title={color}
              onClick={() => toggleFiltro(color, filtroColores, setFiltroColores)}
              className={`w-6 h-6 rounded-full border-2 transition-transform ${
                filtroColores.includes(color)
                  ? 'border-primary scale-110'
                  : 'border-border'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Precio */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Precio</h3>
        <Slider
          min={0}
          max={100000}
          step={1000}
          value={precioSlider}
          onValueChange={(val) => setPrecioSlider(val)}
          onValueCommit={([min, max]) => {
            setPrecioMin(min)
            setPrecioMax(max)
          }}
          className="mb-1"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>${precioSlider[0].toLocaleString()}</span>
          <span>${precioSlider[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Gramos */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Gramos</h3>
        <Slider
          min={0}
          max={1000}
          step={50}
          value={gramosSlider}
          onValueChange={(val) => setGramosSlider(val)}
          onValueCommit={([min, max]) => {
            setGramosMin(min)
            setGramosMax(max)
          }}
          className="mb-1"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{gramosSlider[0]}g</span>
          <span>{gramosSlider[1]}g</span>
        </div>
      </div>

      {/* Descuento */}
      <label className="text-sm font-semibold flex items-center gap-2 text-foreground mt-2">
        <input
          type="checkbox"
          checked={descuento === true}
          onChange={() => setDescuento(descuento === true ? null : true)}
        />
        Solo con descuento
      </label>
    </aside>
  )
}
