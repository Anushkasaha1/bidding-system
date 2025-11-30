'use client'
import { useEffect, useState } from 'react'
import LoanCard from './LoanCard'

export default function LoanList() {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await fetch('http://localhost:3000/api/loans', { cache: 'no-store' })
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        if (!mounted) return
        setLoans(data)
      } catch (e) {
        console.error('Failed to load loans:', e)
        // Fallback mock data
        if (mounted) {
          setLoans([
            { id: 'L1', borrower_name: 'Jyoti Tea Stall', amount: 20000, current_funded_amount: 5000, rewardable: true },
            { id: 'L2', borrower_name: 'Ram Provision', amount: 15000, current_funded_amount: 10000, rewardable: false }
          ])
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  if (loading) return Loading loans...

  return (
    
      {loans.length === 0 ? (
        No loans available
      ) : (
        loans.map(loan => )
      )}
    
  )
}