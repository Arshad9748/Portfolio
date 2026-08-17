import React from 'react'
import market from '../assets/GIF/market.gif'
import wilhelm from '../assets/GIF/wilhelm.gif'
import ProjectLinks from './ProjectLinks.jsx'

const projects =[
  {
    title: 'Wilhelm Tracker',
    technologies: ['JavaScript','React','Node','Tailwind', 'PostgreSQL','Vercel','Render','Supabase' ],
    learned: ["Integrated 4 external APIs (TMDB, Kitsu, IGDB, Open Library) into one unified interface, each with different auth methods and response shapes",
    "Implemented OAuth token refresh for IGDB via Twitch — handling token expiry automatically instead of failing silently",
    "Built a debounced search to avoid firing an API call on every keystroke, cutting unnecessary requests significantly",
    "Designed a BFF (Backend-for-Frontend) pattern so the client never talks to external APIs directly — keeping API keys secure server-side",
    "Handled JWT authentication end-to-end with bcrypt password hashing and protected routes via middleware",
    "Managed schema design in PostgreSQL — including a UNIQUE constraint on (user_id, media_id) to prevent duplicate list entries",
    "Debugged real deployment issues across Vercel, Render, and Supabase — including case-sensitive file path errors and snake_case vs camelCase mismatches between Postgres and JavaScript"]
  },
  {   
    title: 'Market Metrics',
    technologies: ['JavaScript','Python','React','Tailwind', 'MongoDB','Flask'],
    learned: ["Built a complete JWT authentication flow from the frontend side — login, signup, and protected routes talking to a Flask backend",
    "Used bcrypt-hashed credentials and learned how token-based auth differs from session-based auth in practice",
    "Collaborated in a team setting — syncing frontend work with a Flask/ML backend I didn't build myself, which meant adapting to someone else's API contracts instead of designing my own",
    "Handled async state around ML-driven predictions, where response times and data shapes were less predictable than a typical CRUD API",
    "Learned to work with MongoDB from the frontend integration side, after being more used to PostgreSQL's relational structure"
  ]
  },
]

const Projects = () => {
  return (

    <div className='grid grid-cols-1 md:grid-cols-2 mt-6 text-neutral-300'>
      {/*Wihelm Tracker*/}
      <div className=' px-6 py-6 text-sm md:px-12 md:py-12 md:text-base'>
      <img src={wilhelm} alt="Wilhelm Tracker dashboard preview" className='w-full  object-cover'/>
      <div className='p-4'>
        <h3 className='font-bold text-green'>Wilhelm Tracker</h3>
        <ProjectLinks 
          liveUrl="https://wilhelm-tracker-qyo5yapqw-arshad23.vercel.app/"
          githubUrl="https://github.com/Arshad9748/Media-Tracker"
          />
        <p className='flex italic pt-4'>Track movies, tv shows, books, animes and games in one place !</p>
        <div className='flex flex-wrap gap-2 pt-8'>
          {projects[0].technologies.map((tech) =>(
            <span key={tech} className='rounded-full border border-green px-3 py-1 text-sm'>{tech}</span>
          ))}
        </div>
          <div className='mt-6'>
        <h3 className=' text-sm md:text-lg font-bold  mb-3'>What I Learned</h3>
           <ul className='space-y-2'>
            {projects[0].learned.map((point, i) => (
           <li key={i} className='flex gap-2  text-sm'>
            <span className='text-green mt-1'>▹</span>
            <span>{point}</span>
            </li>
            ))}
          </ul>
      </div>
      </div>
      </div>
      {/*Market Metrics*/}
      <div className='px-6 py-6 md:px-12 md:py-12'>
      <img src={market} alt="Market Metrics landing page preview" className='w-full object-cover '/>
      <div className='p-4'>
        <h3 className='font-bold text-green'>Market Metrics</h3>
        <ProjectLinks 
          githubUrl="https://github.com/Arshad9748/Market-Metrics"
          />
        <p className='flex italic pt-4'>A price prediction platform with a React frontend I built from scratch, backed by a Flask + ML pipeline.</p>
        <div className='flex flex-wrap gap-2 pt-8'>
          {projects[1].technologies.map((tech) =>(
            <span key={tech} className='rounded-full border border-green px-3 py-1 text-sm'>{tech}</span>
          ))}
        </div>
          <div className='mt-6'>
        <h3 className='text-sm md:text-lg font-bold  mb-3'>What I Learned</h3>
           <ul className='space-y-2'>
            {projects[1].learned.map((point, i) => (
           <li key={i} className='flex gap-2  text-sm'>
            <span className='text-green mt-1'>▹</span>
            <span>{point}</span>
            </li>
            ))}
          </ul>
      </div>
      </div>
      </div>
    </div>

  )
}

export default Projects