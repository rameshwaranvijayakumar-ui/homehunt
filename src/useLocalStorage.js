import { useState, useEffect } from 'react'
 
// Works like useState, but the value is also saved in the browser (localStorage)
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })
 
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or not available - ignore
    }
  }, [key, value])
 
  return [value, setValue]
}
 
export default useLocalStorage
 