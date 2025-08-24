import React, { useState } from 'react'
import teamwork from '../../assets/images/wi-fi.jpg'
import dashboard from '../../assets/images/global.png'

export default function Features() {




  return <>
    <div className=' fixed-bg'>
      <div className=' lg:w-[85%] w-11/12 m-auto pb-20 text-white'>
        <h3 className=' text-4xl font-extrabold text-center pt-16 pb-16'>Some of our Features</h3>
        <div className=' flex items-center justify-between pb-9 md:pb-0'>
          <img src={dashboard} alt="teamwork" className=' w-[48%] rounded-3xl' />
          <div className=' w-[48%]'>
            <h3 className=' md:text-2xl text-lg font-bold mb-3'>Global Coverage</h3>
            <p className=' md:text-lg font-sans font-normal'><span className=' font-thin'>| </span> Stay connected no matter where you are – from cities to the most rural locations.</p>
            <h3 className=' md:text-2xl text-lg font-bold mb-3 mt-6'>Reliable Connection</h3>
            <p className=' md:text-lg font-sans font-normal'><span className=' font-thin'>| </span> Weather-resistant technology ensures you stay online in rain, snow, or wind.</p>
          </div>
        </div>
        <div className=' flex items-center justify-around pb-5 md:pb-0'>
          <div className=' w-1/2'>
            <h3 className=' md:text-2xl text-lg font-bold mb-3'>High-Speed Internet Anywhere</h3>
            <p className=' md:text-lg font-sans font-normal'><span className=' font-thin'>| </span> Experience lightning-fast speeds, even in remote areas.</p>
            <h3 className=' md:text-2xl text-lg font-bold mb-3 mt-6'>Simple Setup</h3>
            <p className=' md:text-lg font-sans font-normal'><span className=' font-thin'>| </span> Plug-and-play kit with automatic satellite alignment no technician needed.</p>
          </div>
          <img src={teamwork} alt="teamwork" className=' w-5/12 md:h-[400px] h-64 rounded-2xl' />
        </div>
      </div>
    </div>
  </>
}