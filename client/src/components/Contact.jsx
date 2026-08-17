import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'

const contactLinks = [
  {
    label: 'Email',
    href: 'mailto:arshadmahmed0786@gmail.com',
    icon: FiMail,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arshad-murtaza-ahmed/',
    icon: FiLinkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Arshad9748',
    icon: FiGithub,
  },
]

const Contact = () => {
  return (
    <div className='text-center py-24 px-6'>
      <h2 className='text-5xl font-bold'>Let's Talk</h2>
      <p className='text-neutral-400 mt-4'>
        Open to full-stack opportunities — feel free to reach out.
      </p>

      <div className='flex flex-wrap justify-center gap-4 mt-8'>
        {contactLinks.map(({ label, href, icon: Icon }) => ( <a
          
            key={label}
            href={href}
            target={label !== 'Email' ? '_blank' : undefined}
            rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
            className='flex items-center gap-2 px-5 py-3 rounded-full border border-gray-700
                        hover:border-green hover:text-green
                       transition-colors duration-300 text-sm font-medium'
          >
            <Icon size={16} />
            {label}
          </a>
        ))}
      </div>

      <p className='text-neutral-500 text-sm mt-8'>
        I'll usually reply within a day or two.
      </p>
    </div>
  )
}

export default Contact