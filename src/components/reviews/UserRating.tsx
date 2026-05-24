'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Star } from 'lucide-react'

export default function UserRating({ userId }: { userId: string }) {
  const [rating, setRating] = useState<{ average: number, count: number } | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const fetchRating = async () => {
      // In Supabase without RPC, we can just fetch all ratings for this target_id 
      // and calculate on the client (fine for small scale)
      const { data } = await supabase
        .from('reviews')
        .select('rating')
        .eq('target_id', userId)

      if (data && data.length > 0) {
        const sum = data.reduce((acc, curr) => acc + curr.rating, 0)
        setRating({
          average: sum / data.length,
          count: data.length
        })
      } else {
        setRating({ average: 0, count: 0 })
      }
    }

    fetchRating()
  }, [userId, supabase])

  if (!rating || rating.count === 0) return null

  return (
    <div className="flex items-center gap-1 text-yellow-500 bg-yellow-50 px-1.5 py-0.5 rounded text-xs font-medium border border-yellow-100">
      <Star size={12} className="fill-current" />
      <span>{rating.average.toFixed(1)}</span>
      <span className="text-yellow-600/60 ml-0.5">({rating.count})</span>
    </div>
  )
}
