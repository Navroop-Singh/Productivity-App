import HomeCarousel from '@/components/HomeCarousel'
import React from 'react'

export default function carousel() {
    return (
        <>
            <div className='carousel-container'>
                <HomeCarousel />
            </div>

            <style jsx>{`
                .carousel-container {
                    width: 100%;
                    height: 400px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
            `}</style>
        
        </>
        
    )
}
