'use client'

import { useState } from 'react'

interface ProductoCardProps {
  producto: any
  onAbrir?: () => void
}

function precioConIva(precio: string, iva: string): string {
  const base = parseFloat(precio)
  const porcentaje = parseFloat(iva)
  if (isNaN(base) || isNaN(porcentaje)) return precio

  const total = base + (base * porcentaje / 100)
  return total.toFixed(0)
}

function formatearCOP(valor: number | string): string {
  const numero = typeof valor === 'string' ? parseFloat(valor) : valor
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(numero)
}

export default function ProductoCard({ producto, onAbrir }: ProductoCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const imagenActual = producto.imagenes[selectedIndex]
  const tieneDescuento =
    producto.descuento &&
    producto.precio &&
    producto.precio !== producto.preciofinal

  const mensajeWhatsApp = `Hola, quiero comprar el producto: ${producto.Nombre}
Fragancia: ${producto.fragancia}
Gramos: ${producto.gramos}g
Precio: ${formatearCOP(producto.preciofinal)}`

  return (
    <div
      onClick={onAbrir}
      className="bg-card text-foreground rounded-xl shadow-md overflow-hidden border border-border hover:shadow-lg transition flex flex-col h-full cursor-pointer"
    >
      {/* Imagen */}
      <div className="relative h-64 w-full">
        <img
          src={imagenActual}
          alt={producto.Nombre}
          className="w-full h-full object-cover transition duration-300"
        />
        {tieneDescuento && (
          <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow">
            🔥 En oferta
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold font-[family-name:var(--font-rouge-script)]">{producto.Nombre}</h2>
          <p className="text-sm text-muted-foreground line-clamp-2">{producto.descripcion}</p>

          <div className="flex items-baseline gap-2">
            <p className="text-lg font-semibold text-black dark:text-white">
              {formatearCOP(producto.preciofinal)}
            </p>
            {tieneDescuento && (
              <>
                <p className="text-sm line-through text-muted-foreground">
                  {formatearCOP(precioConIva(producto.precio, producto.iva))}
                </p>
                <p className="text-xs bg-muted text-primary px-2 py-0.5 rounded-full font-medium">
                  -{producto.descuento}%
                </p>
              </>
            )}
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p><span className="font-semibold text-foreground">IVA:</span> {producto.iva}%</p>
            <p><span className="font-semibold text-foreground">Fragancia:</span> {producto.fragancia}</p>
            <p><span className="font-semibold text-foreground">Gramos:</span> {producto.gramos}</p>
            <p><span className="font-semibold text-foreground">Categoría:</span> {producto.categoria}</p>
          </div>

          <div className="mt-3 flex gap-2 items-center flex-wrap">
            {producto.colores.map((color: string, idx: number) => (
              <button
                key={idx}
                title={color}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedIndex(idx)
                }}
                className={`w-6 h-6 rounded-full border-2 transition ${
                  selectedIndex === idx ? 'border-primary scale-110' : 'border-border'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* WhatsApp */}
        <div
          className="mt-auto pt-4 flex justify-end"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={`https://wa.me/573196791189?text=${encodeURIComponent(mensajeWhatsApp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-primary hover:brightness-90 text-primary-foreground px-4 py-1.5 rounded transition shadow"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
