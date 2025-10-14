import React from 'react'
import Image from 'next/image'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import clock from "/assets/clock.png"

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1, slidesToSlide: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 1, slidesToSlide: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1, slidesToSlide: 1 }
};

export default function HomeCarousel() {
  
  const slides = [
    {
      image:clock,
      title: "Save Time and Money!",
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.`
    },

    {
      image: clock,
      title: "Save Time and lots of Money!",
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.`
    },


  ]
  
  
  return (
    <div className='carousel-container'>
      <Carousel
        responsive={responsive}
        showDots={true}
        arrows={true}
        infinite={true}
      >
        {slides.map((slide, index) => (
          <div key={index} className='carousel-slide'>
            <div className='image-wrapper'>
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className='carousel-image'
              />
            </div>

            <div className='text-container'>
              <h2 className='slide-title'>{slide.title}</h2>
              <p className='slide-text'>{slide.text}</p>
            </div>
          </div>
        
        ))}
      </Carousel>

      <style jsx>
        {`
          .carousel-container {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;

          }

          .carousel-slide {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2rem;

          }

          .image-wrapper {
            position: relative;
            width: 350px;
            height: 350px;
            flex-shrink: 0;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .carousel-image {
            object-fit: contain;
            
          }

          .text-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
        `}
      </style>

    </div>
    
  )
}
