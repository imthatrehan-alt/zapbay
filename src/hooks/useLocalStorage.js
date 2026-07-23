import { useState, useEffect, useRef } from 'react'

export function useLocalStorage(key, initialData) {
  // 1. State initializer runs only once initially
  const [data, setData] = useState(() => {
    const existingData = localStorage.getItem(key)
    return existingData ? JSON.parse(existingData) : initialData
  })

  // 2. Track the previous key to force an immediate update when key changes
  const prevKeyRef = useRef(key)
  useEffect(() => {
    if (prevKeyRef.current !== key) {
      prevKeyRef.current = key
      const existingData = localStorage.getItem(key)
      setData(existingData ? JSON.parse(existingData) : initialData)
    }
  }, [key, initialData])

  // 3. Update function to save data and notify other components
  const updateLocalStorage = (newData) => {
    const resolved = typeof newData === 'function' ? newData(data) : newData
    localStorage.setItem(key, JSON.stringify(resolved))
    setData(resolved)
    
    window.dispatchEvent(
      new CustomEvent('localStorageUpdated', { 
        detail: { key, newValue: resolved } 
      })
    )
  }

  // 4. Listen for updates from other tabs/components
  useEffect(() => {
    const handleStorageUpdate = (e) => {
      if (e.detail.key === key) {
        setData(e.detail.newValue)
      }
    }

    window.addEventListener('localStorageUpdated', handleStorageUpdate)
    return () => window.removeEventListener('localStorageUpdated', handleStorageUpdate)
  }, [key])

  return [data, updateLocalStorage]
}