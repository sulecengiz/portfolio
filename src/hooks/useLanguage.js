import { useState } from 'react'

export function useLanguage() {
  const [language, setLanguage] = useState('tr')
  const toggleLanguage = () => setLanguage((current) => current === 'tr' ? 'en' : 'tr')
  return { language, setLanguage, toggleLanguage }
}
