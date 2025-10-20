"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import React from 'react';
import Image from 'next/image';
import clock from "@/assets/clock.png";



export default function HomeCarousel() {
  
  const slides = [
    {
      image: clock,
      title: "Save Time and Money",
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor.`
    },

    {
      image: clock,
      title: "Save Time and Lots of Money",
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.`
    },


  ]
  
  
  return (
    <div className='carousel-container'>
      <Swiper
      className='my-swiper'
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        slidesPerView={1}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className='slide-outer'>
            <div className='slide-inner'>
              <div className='image-wrapper'>
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className='carousel-image'
                />
              </div>

              <div className='text-container'>
                <div>
                  <h2 className='slide-title'>{slide.title}</h2>
                </div>
                <div>
                  <p className='slide-text'>{slide.text}</p>
                </div>
              </div>

            </div>
            
          </SwiperSlide>
        
        ))}
      </Swiper>

      <style jsx>
        {`
          .carousel-container {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            min-width: 420px;
            background: white;
            border-radius: 10px;
            padding: 1rem;
          }

        

          .slide-inner {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 2rem;
            flex-shrink: 0;
            width: 100%; 
            padding: 1rem;         
            box-sizing: border-box;  
          }

          .swiper-wrapper {
            display: flex;
            gap: 4rem;
            padding: 2rem;
          }

          .image-wrapper {
            position: relative;
            width: 300px;
            height: 300px;
            flex-shrink: 0;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .carousel-image {
            object-fit: contain;
            
          }

          .text-container {
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: flex-start;
            gap: 1rem;
            flex: 1;
          }

          .slide-title {
            font-size: 1.5rem;
            color: #292875;
            font-weight: bold;
          }

          .slide-text {
            font-size: 1rem;
            color: #292875;
          }

          @media (max-width: 768px) {
            .slide-title {
              font-size: 1.5rem
            }

            .slide-text {
              font-size: 0.9rem
            }

            .image-wrapper {
              width: 250px;
              height: 250px;
            }
          }

          @media (max-width: 600px) {
            .slide-title {
              font-size: 1.2rem
            }

            .slide-text {
              font-size: 0.8rem
            }

            .image-wrapper {
              width: 150px;
              height: 150px;
            }
          }

        `}
      </style>

    </div>
  )
}