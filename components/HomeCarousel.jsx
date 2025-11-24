"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import React from 'react';
import Image from 'next/image';
import clock from "@/assets/clock.png";
import StatGraph from "@/assets/StatGraph.png";
import friendstat from "@/assets/friendstat.png";
import task from "@/assets/create.png"



export default function HomeCarousel() {
  
  const slides = [
    {
      image: StatGraph,
      title: "Performance Stats & Visualization",
      text: `View detailed statistics of your tasks and sessions. Use interactive graphs to get a clear visual overview of your performance. Track trends over time, identify your most productive periods, and compare progress across different goals.`
    },

    {
      image: friendstat,
      title: "Social Collabration",
      text: `Connect and share progress with friends or teammates, create challenges, and motivate each other to stay productive. Track each other's achievements, celebrate milestones together, and exchange tips and strategies to improve focus.`
    },

    {
      image: task,
      title: "Task Management",
      text: `Effortlessly stay organized with a powerful yet intuitive task system. Create new tasks in seconds, edit existing ones, and update progress as you go. Each task includes a clearly visible status, priority level, and deadline so you always know what needs your attention next.`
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

          @media (max-width: 800px) {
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

          @media (max-width: 700px) {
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