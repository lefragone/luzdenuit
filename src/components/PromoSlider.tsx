'use client'

import { useDataPromo } from '@/hooks/useDataPromo'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

export default function PromoSlider() {
  const { data, loading, error } = useDataPromo()

  if (loading)
    return (
      <p className="text-center text-lg text-muted-foreground">
        Cargando promociones...
      </p>
    )

  if (error)
    return (
      <p className="text-destructive text-center font-semibold">
        {error}
      </p>
    )

  if (!data.length)
    return (
      <p className="text-center text-muted-foreground">
        No hay promociones disponibles.
      </p>
    )

  return (
    <div className="w-full max-w-6xl mx-auto px-4 overflow-hidden"> {/* 👈 FIX aquí */}
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        loop
        spaceBetween={30}
        slidesPerView={1}
        className="rounded-2xl border border-border bg-card shadow-[0_4px_30px_rgba(0,0,0,0.1)] promo-swiper"
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
              <img
                src={item.image}
                alt={item.description}
                className="absolute inset-0 w-full h-full object-cover brightness-75 transition duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center text-center px-6">
              <h2 className="text-white text-2xl md:text-4xl font-medium drop-shadow-xl leading-snug animate-fade-in-up">

                  {item.description}
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
