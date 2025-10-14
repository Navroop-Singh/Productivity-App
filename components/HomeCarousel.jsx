import Image from 'next/image'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import clock from "../assets/clock.png"

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1, slidesToSlide: 1 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 1, slidesToSlide: 1 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1, slidesToSlide: 1 }
};

export default function HomeCarousel() {
  
  const slides = [
    {
      image: clock,
      title: "Save Time and Money",
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat.`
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
      <Carousel
        responsive={responsive}
        showDots={true}
        arrows={true}
        infinite={true}
      >
        {slides.map((slide, index) => (
          <div key={index} className='carousel-slide'>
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
            flex-direction: row;
            align-items: center;
            justify-content: center;
            gap: 2rem;


          }

          .slide-inner {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 80%;
            gap: 4rem;
            flex-shrink: 0;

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
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            gap: 1rem;
            flex: 1;
          }

          .slide-title {
            font-size: 2rem;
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

          @media (max-width: 500px) {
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