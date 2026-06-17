import { useState, useEffect } from 'react'

// Хук читает значение из localStorage при первом запуске
// и сохраняет туда же при каждом изменении.
// Если в localStorage ничего нет или он недоступен — используется initialValue.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch (error) {
      console.warn('Не удалось прочитать localStorage:', error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn('Не удалось сохранить в localStorage:', error)
    }
  }, [key, value])

  return [value, setValue]
}
