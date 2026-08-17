// TextAnimation.jsx
import { useState, useEffect } from 'react'

const TextAnimation = ({ texts }) => {
  const [textIndex, setTextIndex] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const text = texts[textIndex]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (isDeleting) {
          if (prevIndex > 0) return prevIndex - 1
          // finished deleting -> move to next phrase
          setIsDeleting(false)
          setTextIndex((prev) => (prev + 1) % texts.length)
          return 0
        } else {
          if (prevIndex < text.length) return prevIndex + 1
          return prevIndex
        }
      })
    }, 160)
    return () => clearInterval(interval)
  }, [text, isDeleting, texts.length])

  useEffect(() => {
    let timeout
    if (currentIndex === text.length && !isDeleting) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    }
    return () => clearTimeout(timeout)
  }, [currentIndex, isDeleting, text])

  return (
    <span className='text-green' >
      {text.slice(0, currentIndex)}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default TextAnimation