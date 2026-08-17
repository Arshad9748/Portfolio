import React from 'react'

const About = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 pt-20  px-6   md:px-12 '>
      <h3 className='text-neutral-600 text-sm '>ABOUT</h3>
      <div className='md:col-span-2 max-w-2xl text-justify text-sm/relaxed md:text-lg/relaxed text-neutral-400 text-pretty md:pt-16'>
      <p>
        I'm Ahmed, an MCA graduate from Kolkata. I learned to build software the way most people learn,
        through tutorials and it's true for my other knowledge and skills, during my learning journey 
        i hit a wall where following along stopped teaching me anything. So i started building instead,
        Wilhelm Tracker was the result, a full-stack app that forced me to actually understand 
        authentication, external APIs, and deployment rather than just recognizing the syntax.
      </p>
      <p className='pt-2'>
        I'm currently looking for my first role as a full-stack developer, ideally somewhere i can keep
        learning by doing. Outside of code, I'm usually deep in games like Fallout, State of Decay and 
        Dark Souls they have probably taught me more about persistence than any course did.
      </p>
      </div>
    </div>
  )
}
 
export default About