import { useState, useCallback } from 'react'
import { searchJobs } from '../services/jobService'

export function useJobSearch() {
  const [results, setResults] = useState(null)
  const [filters, setFilters] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const search = useCallback(async (nextFilters) => {
    setLoading(true)
    setError(null)
    setResults(null)
    setFilters(nextFilters)
    try {
      const data = await searchJobs(nextFilters)
      setResults(data)
    } catch (err) {
      setError(err.message || 'Erro ao buscar vagas')
    } finally {
      setLoading(false)
    }
  }, [])

  const clear = useCallback(() => {
    setResults(null)
    setFilters(null)
    setError(null)
  }, [])

  return { results, filters, loading, error, search, clear }
}
