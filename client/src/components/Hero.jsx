import {useEffect, useState } from 'react'
import TextAnimation from './TextAnimation'
import { RiArrowDownDoubleLine } from "react-icons/ri";


const quality = ['Building things that work','Solving real problems' , 'Learning by shipping']

const Hero = () => {

  return (
    <div>
    <div className='flex flex-col gap-4  pt-40 md:pt-80 pl-6 md:pl-12 text-xl sm:text-4xl  lg:text-6xl xl:text-7xl '><h1>I'm a Full-Stack Developer  </h1><h2> who loves <TextAnimation texts={quality}/></h2></div>
    <aside className='flex  items-end justify-end pt-20 md:pt-40 lg:pt-60 px-6 md:px-12 font-bold text-green text-sm md:text-base'>SCROLL<p className='pl-2 pb-1'><RiArrowDownDoubleLine/></p></aside>
    </div>
  )
}

export default Hero