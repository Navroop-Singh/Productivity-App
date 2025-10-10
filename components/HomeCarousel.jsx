import React from 'react'
import Image from 'next/image'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1, slidesToSlide: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 1, slidesToSlide: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1, slidesToSlide: 1 }
};

export default function HomeCarousel() {
  
  const slides = [
    {
      image: '/images/carousel1.jpg',
      title: "Save Money Image",
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.`
    },

    {
      image: '/images/carousel1.jpg',
      title: "Save Money Image",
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

    </div>
  )
}
