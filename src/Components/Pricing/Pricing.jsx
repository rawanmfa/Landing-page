import React, { useState } from 'react'
import Reviews from '../Reviews/Reviews';

export default function Pricing() {

  const pricingOptions = [
    {
      plan: "standard plan",
      price: "99",
      allowedfeatures: [
        "Speeds up to 100 Mbps",
        "Great for families & small households",
        "Unlimited data",
        "Compact setup kit included"
      ],
      notallowedfeatures: [
        "Advanced collaboration tools",
        "Customizable dashboards",
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "Integrations with other apps",
      ],
      buttonText: "Get Standard"
    },
    {
      plan: "Pro plan",
      price: "149",
      allowedfeatures: [
        "Speeds up to 250 Mbps",
        "Optimized for streaming, gaming & remote work",
        "Priority network access",
        "Enhanced router included",
      ],
      notallowedfeatures: [
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "Integrations with other apps",
      ],
      buttonText: "Choose Pro"
    },
    {
      plan: "Team plan",
      price: "29",
      description: "The ultimate solution for growing teams and businesses.",
      allowedfeatures: [
        "Unlimited tasks",
        "Unlimited users",
        "Basic project boards",
        "Priority support",
        "Advanced collaboration tools",
        "Customizable dashboards",
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "Integrations with other apps",
      ],
      notallowedfeatures: [
      ],
      buttonText: "Choose plan"
    },
  ];


  return <>
    <div className='galaxy-bg bg-cover'>
      <div className='mt-16 w-11/12 m-auto pb-8 pt-10 lg:w-[85%]'>
        <h3 className=' text-white text-4xl font-extrabold text-center mb-10'>Pricing Plans</h3>
        <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8 '>
          <div className=" m-auto max-w-sm p-4 backdrop-blur-sm border hover:border-blue-300 border-gray-200 rounded-xl shadow-xl sm:p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105">
            <h5 className="mb-3 text-xl font-bold text-white">Standard plan</h5>
            <div className="flex items-baseline text-white">
              <span className="text-3xl font-semibold">$</span>
              <span className="text-4xl font-extrabold tracking-tight">99</span>
              <span className="ms-1 text-xl font-normal text-gray-500">/month</span>
            </div>
            <ul role="list" className="space-y-5 my-7">
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Speeds up to 100 Mbps</span>
              </li>
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Great for families & small households</span>
              </li>
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Unlimited data</span>
              </li>
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Compact setup kit included</span>
              </li>
            </ul>
            <button type="button" className="text-black bg-white font-medium rounded-lg text-base px-5 py-2.5 inline-flex justify-center w-full text-center me-2 mb-2">Get Standard</button>
          </div>
          <div className=" relative  m-auto max-w-sm p-4 backdrop-blur-sm border hover:border-blue-300 border-gray-200 rounded-xl shadow-xl sm:p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105">
          <div className=' absolute -top-3 left-6 bg-sky-600 rounded-3xl'><span className=' text-xs mx-2'>most popular</span></div>
            <h5 className="mb-3 text-xl font-bold text-white">Pro plan</h5>
            <div className="flex items-baseline text-white">
              <span className="text-3xl font-semibold">$</span>
              <span className="text-4xl font-extrabold tracking-tight">149</span>
              <span className="ms-1 text-xl font-normal text-gray-500">/month</span>
            </div>
            <ul role="list" className="space-y-5 my-7">
              <li className="flex items-center" >
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Speeds up to 250 Mbps</span>
              </li>
              <li className="flex items-center" >
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Optimized for streaming, gaming & remote work</span>
              </li>
              <li className="flex items-center" >
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Priority network access</span>
              </li>
              <li className="flex items-center" >
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Enhanced router included</span>
              </li>
            </ul>
            <button type="button" className="text-black bg-white font-medium rounded-lg text-base px-5 py-2.5 inline-flex justify-center w-full text-center me-2 mb-2">Choose Pro</button>
          </div>
          <div className=" m-auto max-w-sm p-4 backdrop-blur-sm border hover:border-blue-300 border-gray-200 rounded-xl shadow-xl sm:p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105">
            <h5 className="mb-3 text-xl font-bold text-white">Enterprise Plan</h5>
            <div className="flex items-baseline text-white">
              <span className="text-3xl font-extrabold tracking-tight">Custom Pricing</span>
            </div>
            <ul role="list" className="space-y-5 my-7">
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Speeds up to 500 Mbps</span>
              </li>
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Ideal for businesses, ships, and airlines</span>
              </li>
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Multiple user support</span>
              </li>
              <li className="flex items-center">
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-300 ms-3">Dedicated customer support</span>
              </li>
            </ul>
            <button type="button" className="text-black bg-white font-medium rounded-lg text-base px-5 py-2.5 inline-flex justify-center w-full text-center me-2 mb-2">Contact Sales</button>
          </div>
        </div>
      </div>
    </div>
  </>
}