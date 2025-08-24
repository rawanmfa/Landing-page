import React, { useState } from 'react'
import Features from '../Features/Features'
import Reviews from '../Reviews/Reviews'
import Pricing from '../Pricing/Pricing'
import CTA from '../CTA/CTA'

export default function Home() {



    
  return <>
    
    <div className=" flex items-start md:pt-24 justify-center main-bg md:bg-contain bg-repeat-round h-screen">
      <div className=' flex flex-col justify-center items-center gap-6 w-3/4 text-center mt-10 md:mt-0'>
        <h1 className=' text-white md:text-6xl text-4xl'>High-Speed Internet, Anywhere on Earth</h1>
        <p className=' text-white md:text-lg font-normal text-center'>Ready to conquer your day? Let's turn your to-dos<br/> into done's!</p>
        <button type="button" class="text-black font-mono font-bold bg-white rounded-lg text-base px-4 py-2.5 text-center me-2 mb-2">ORDER NOW</button>
      </div>
    </div>
    <CTA/>
    <Features/>
    <Reviews/>
    <Pricing/>
    <CTA/>
  </>
}