'use client'

import { useEffect, useState } from 'react'

export function useProductosAgrupados() {
  const [data, setData] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://docs.google.com/spreadsheets/d/137gBHXL3prPMF8jkzsxP925-kKQRfvDQa1YsAmTe2YY/gviz/tq?tqx=out:csv'
        )
        const text = await response.text()
        const rows = text.split('\n').slice(1)

        const productosCrudos = rows.map((row) => {
          const [
            Codigo,
            Nombre,
            descripcion,
            precio,
            imagen,
            categoria,
            color,
            gramos,
            fragancia,
            cdisponible,
            cvendido,
            descuento,
            iva,
            preciofinal,
            stock,
            fecha,
          ] = row.split(',')

          return {
            Codigo: Codigo?.replace(/^"|"$/g, '').trim(),
            Nombre: Nombre?.replace(/^"|"$/g, '').trim(),
            descripcion: descripcion?.replace(/^"|"$/g, '').trim(),
            precio: precio?.replace(/^"|"$/g, '').trim(),
            imagen: imagen?.replace(/^"|"$/g, '').trim(),
            categoria: categoria?.replace(/^"|"$/g, '').trim(),
            color: color?.replace(/^"|"$/g, '').trim(),
            gramos: gramos?.replace(/^"|"$/g, '').trim(),
            fragancia: fragancia?.replace(/^"|"$/g, '').trim(),
            cdisponible: cdisponible?.replace(/^"|"$/g, '').trim(),
            cvendido: cvendido?.replace(/^"|"$/g, '').trim(),
            descuento: descuento?.replace(/^"|"$/g, '').trim(),
            iva: iva?.replace(/^"|"$/g, '').trim(),
            preciofinal: preciofinal?.replace(/^"|"$/g, '').trim(),
            stock: stock?.replace(/^"|"$/g, '').trim().toUpperCase(),
            fecha: fecha?.replace(/^"|"$/g, '').trim(),
          }
        })

        const disponibles = productosCrudos.filter((item) => item.stock === 'TRUE')

        const agrupado: Record<string, any> = {}

        disponibles.forEach((item) => {
          const { Codigo, color, imagen, ...resto } = item

          if (!agrupado[Codigo]) {
            agrupado[Codigo] = {
              Codigo,
              ...resto,
              colores: [],
              imagenes: [],
            }
          }

          if (color && !agrupado[Codigo].colores.includes(color)) {
            agrupado[Codigo].colores.push(color)
          }

          if (imagen && !agrupado[Codigo].imagenes.includes(imagen)) {
            agrupado[Codigo].imagenes.push(imagen)
          }
        })

        setData(agrupado)
      } catch (error) {
        setError('Error al cargar productos')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { data, loading, error }
}
