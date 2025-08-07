"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

const SwiperSlider = ({
  slides = [],
  loop = true,
  autoplay = { delay: 3000, disableOnInteraction: false },
  showNavigation = true,
  showPagination = true,
  className = '',
  dotsClassName = '',
  ...props
}) => {
  const paginationConfig = showPagination
    ? {
        clickable: true,
        renderBullet: (index, className) => {
          return `<span class="${className} ${dotsClassName}">${index + 1}</span>`
        },
      }
    : false

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      loop={loop}
      autoplay={autoplay}
      navigation={showNavigation}
      pagination={paginationConfig}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      className={className}
      {...props}
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
          {slide}
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default SwiperSlider