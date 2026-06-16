'use client'

import { useEffect, useState } from 'react'

export type PromoItem = {
  description: string
  image: string
  habilitada: boolean
}

export function useDataPromo() {
  const [data, setData] = useState<PromoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<null | string>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://docs.google.com/spreadsheets/d/1wlcSM6bjg7N1KG-MLh0hUPHI8Ee1-orLPUU20e_HGCs/gviz/tq?tqx=out:csv'
        )
        const text = await response.text()
        const rows = text.split('\n').slice(1)

        const parsed = rows
          .map((row) => {
            const [description, image, habilitada] = row.split(',')
            return {
              description: description?.replace(/^"|"$/g, '').trim(),
              image: image?.replace(/^"|"$/g, '').trim(),
              habilitada: habilitada?.toLowerCase().includes('true'),
            }
          })
          .filter(
            (item) =>
              item.habilitada === true &&
              item.description &&
              item.image &&
              item.description !== '""'
          )

        setData(parsed)
      } catch (error) {
        console.error('❌ Error al cargar CSV:', error)
        setError('Error al obtener promociones')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { data, loading, error }
}
