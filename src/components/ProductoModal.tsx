'use client'

import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useRef, useState } from 'react'

export default function ProductoModal({ producto, abierto, onClose }: any) {
  const [colorSeleccionado, setColorSeleccionado] = useState(producto.colores[0])

  const imagenActual =
    producto.imagenes[producto.colores.indexOf(colorSeleccionado)] || producto.imagenes[0]

  const mensajeWhatsApp = `Hola, quiero comprar el producto: ${producto.Nombre}
Color: ${colorSeleccionado}
Fragancia: ${producto.fragancia}
Gramos: ${producto.gramos}g
Precio: ${formatearCOP(producto.preciofinal)}`

  const imgRef = useRef<HTMLImageElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - left) / width) * 100
    const y = ((e.clientY - top) / height) * 100

    if (imgRef.current) {
      imgRef.current.style.transformOrigin = `${x}% ${y}%`
      imgRef.current.style.transform = 'scale(2)'
    }
  }

  const handleMouseLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = 'scale(1)'
      imgRef.current.style.transformOrigin = 'center center'
    }
  }

  function formatearCOP(valor: number | string): string {
    const numero = typeof valor === 'string' ? parseFloat(valor) : valor
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(numero)
  }

  return (
    <Transition show={abierto} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="bg-card text-foreground rounded-xl max-w-3xl w-full shadow-xl p-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Imagen con lupa */}
                  <div
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="relative w-full sm:w-1/2 overflow-hidden rounded-lg"
                  >
                    <img
                      ref={imgRef}
                      src={imagenActual}
                      alt={producto.Nombre}
                      className="w-full h-auto object-cover transition-transform duration-200 ease-out"
                    />
                  </div>

                  {/* Info del producto */}
                  <div className="flex flex-col gap-2 sm:w-1/2">
                    <Dialog.Title className="text-4xl font-bold font-[family-name:var(--font-rouge-script)]">{producto.Nombre}</Dialog.Title>
                    <p className="text-sm text-muted-foreground">{producto.descripcion}</p>

                    <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <p><span className="font-medium text-foreground">Fragancia:</span> {producto.fragancia}</p>
                      <p><span className="font-medium text-foreground">Categoría:</span> {producto.categoria}</p>
                      <p><span className="font-medium text-foreground">Gramos:</span> {producto.gramos}g</p>
                      <p><span className="font-medium text-foreground">IVA:</span> {producto.iva}%</p>
                    </div>

                    {parseFloat(producto.descuento) > 0 ? (
                      <div className="mt-2">
                        <p className="text-lg font-bold text-primary">
                          {formatearCOP(producto.preciofinal)}{' '}
                          <span className="text-xs bg-muted text-primary px-2 py-0.5 rounded-full">
                            En oferta
                          </span>
                        </p>
                        <p className="text-sm line-through text-muted-foreground">
                          {formatearCOP(
                            parseFloat(producto.precio) * (1 + parseFloat(producto.iva) / 100)
                          )}
                        </p>
                      </div>
                    ) : (
                      <p className="text-lg font-bold mt-2 text-primary">
                        {formatearCOP(producto.preciofinal)}
                      </p>
                    )}

                    {/* Selector de colores */}
                    <div className="mt-4">
                      <h4 className="text-sm font-medium mb-2 text-foreground">Colores:</h4>
                      <div className="flex gap-2">
                        {producto.colores.map((color: string, i: number) => (
                          <button
                            key={i}
                            onClick={() => setColorSeleccionado(color)}
                            className={`w-6 h-6 rounded-full border-2 transition ${
                              colorSeleccionado === color
                                ? 'border-primary scale-110'
                                : 'border-border'
                            }`}
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Botón WhatsApp */}
                    <div className="mt-6">
                      <a
                        href={`https://wa.me/573196791189?text=${encodeURIComponent(mensajeWhatsApp)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center bg-primary hover:brightness-90 text-primary-foreground font-semibold text-sm sm:text-base px-4 py-3 rounded-xl transition block"
                      >
                        Comprar por WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Botón cerrar */}
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={onClose}
                    className="text-sm px-4 py-2 border border-border rounded hover:bg-muted transition text-foreground"
                  >
                    Cerrar
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
