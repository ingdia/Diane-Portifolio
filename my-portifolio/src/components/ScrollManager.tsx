import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Goes to the linked section, or to the top when a new page opens. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}

export default ScrollManager
