import { useState } from 'react'

export default function useCountries() {
  const [countries] = useState([])
  const [loading] = useState(false)

  return {
    countries,
    loading,
  }
}
