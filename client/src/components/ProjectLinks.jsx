import { FiGithub, FiExternalLink } from 'react-icons/fi'

const ProjectLinks = ({ liveUrl, githubUrl }) => {
  return (
    <div className='flex gap-3 mt-4'>
  
      {liveUrl && (<a
        
          href={liveUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 
                     text-neutral-300 hover:border-green hover:text-green 
                     transition-colors duration-300 text-sm font-medium'
        >
          <FiExternalLink size={16} />
          Live Demo
        </a>
      )}

      <a
        href={githubUrl}
        target='_blank'
        rel='noopener noreferrer'
        className='flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 
                   text-neutral-300 hover:border-green hover:text-green 
                   transition-colors duration-300 text-sm font-medium'
      >
        <FiGithub size={16} />
        GitHub
      </a>
    </div>
  )
}

export default ProjectLinks