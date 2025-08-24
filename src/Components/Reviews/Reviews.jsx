import React, { useState } from 'react'
import muslimwoman from '../../assets/images/muslim-woman.jpg'
import man from '../../assets/images/male.png'
import hijabwoman from '../../assets/images/hijab-woman.jpg'

export default function Reviews() {


  const reviews = [
    {
      name: "Rawan Mahmoud",
      title: "Full Stack Developer",
      date: "July 31, 2025",
      text: "I live in a rural area where traditional providers don’t reach. With SkyNet, I can now work from home without interruptions. Setup was surprisingly easy.",
      img: muslimwoman
    },
    {
      name: "Yossif Mahmoud",
      title: "CTO, Tech Solutions",
      date: "September 2, 2024",
      text: "We take our RV on long trips, and SkyNet keeps us connected everywhere. Sometimes the speed drops during heavy storms, but overall it’s a game-changer.",
      img: man
    },
    {
      name: "Sama Mahmoud",
      title: "Product Manager",
      date: "March 3, 2024",
      text: "Latency was my biggest concern, but SkyNet proved me wrong. I can play competitive games smoothly, even from my cabin in Alaska.",
      img: hijabwoman
    }
  ];
  const [active, setActive] = useState(0);
  const goToPrev = () => {
    setActive((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setActive((prevIndex) =>
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setActive(index);
  };


  return <>

    <div className=' mt-16 lg:w-[85%]  w-11/12 m-auto mb-16'>
      <h3 className='  text-white md:text-4xl text-3xl font-extrabold text-center'>Reviews from our Customers</h3>
      <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10'>
        {reviews.map((review, index) => (
          <div key={index} className=' backdrop-blur-sm border hover:border-blue-300 rounded-xl'> 
            <div className='m-5'>
              <div class="flex items-center mb-4">
              <img class="w-16 h-16 me-4 rounded-full" src={review.img} alt={review.name} />
              <div class="font-medium">
                <p>{review.name}</p>
              </div>
            </div>
            <footer class="mb-5 text-xs text-gray-300">Reviewed on {review.date}</footer>
            <p class="mb-2 text-gray-400 font-sans ">"{review.text}"</p>
            </div>
          </div>
        ))}</div>
    </div>

  </>
}