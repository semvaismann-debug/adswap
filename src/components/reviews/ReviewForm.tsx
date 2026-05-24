'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Star, MessageSquare } from 'lucide-react'

type Props = {
  dealId: string
  reviewerId: string
  targetId: string
}

export default function ReviewForm({ dealId, reviewerId, targetId }: Props) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const supabase = createClient()

  useEffect(() => {
    const checkExisting = async () => {
      const { data } = await supabase
        .from('reviews')
        .select('id, rating, comment')
        .eq('deal_id', dealId)
        .eq('reviewer_id', reviewerId)
        .maybeSingle()

      if (data) {
        setRating(data.rating)
        setComment(data.comment || '')
        setSubmitted(true)
      }
      setLoading(false)
    }
    checkExisting()
  }, [dealId, reviewerId, supabase])

  const handleSubmit = async () => {
    if (rating === 0) {
      setError('Пожалуйста, выберите оценку')
      return
    }
    setLoading(true)
    setError('')

    const { error: submitError } = await supabase.from('reviews').insert({
      deal_id: dealId,
      reviewer_id: reviewerId,
      target_id: targetId,
      rating,
      comment: comment.trim() || null
    })

    if (submitError) {
      if (submitError.code === '23505') { // unique violation
        setError('Вы уже оставили отзыв для этой сделки')
      } else {
        setError('Не удалось отправить отзыв. Попробуйте позже.')
      }
      setLoading(false)
    } else {
      setSubmitted(true)
      setLoading(false)
    }
  }

  if (loading && !submitted) {
    return <div className="animate-pulse h-24 bg-gray-50 rounded-xl" />
  }

  if (submitted) {
    return (
      <div className="bg-green-50/50 border border-green-100 rounded-xl p-5 mb-5">
        <h4 className="text-sm font-semibold text-green-800 mb-2 flex items-center gap-2">
          <Star className="fill-green-500 text-green-500" size={16} />
          Ваш отзыв сохранен
        </h4>
        <div className="flex gap-1 mb-2">
          {[1, 2, 3, 4, 5].map(star => (
            <Star key={star} size={16} className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
          ))}
        </div>
        {comment && <p className="text-sm text-gray-700 italic">«{comment}»</p>}
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm mb-5">
      <h4 className="text-sm font-semibold text-navy-900 mb-1">Оцените партнера</h4>
      <p className="text-xs text-gray-500 mb-4">Сделка завершена. Ваш отзыв поможет другим пользователям.</p>

      <div className="flex items-center gap-2 mb-4">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            className="focus:outline-none transition-transform hover:scale-110"
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => setRating(star)}
          >
            <Star 
              size={24} 
              className={`transition-colors ${
                star <= (hoveredRating || rating) 
                  ? 'fill-yellow-400 text-yellow-400' 
                  : 'text-gray-200 hover:text-yellow-200'
              }`} 
            />
          </button>
        ))}
      </div>

      <div className="relative mb-4">
        <MessageSquare size={16} className="absolute left-3 top-3 text-gray-400" />
        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Напишите комментарий (необязательно)..."
          className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent min-h-[80px] resize-y"
          maxLength={500}
        />
      </div>

      {error && <p className="text-xs text-red-600 mb-3">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading || rating === 0}
        className="btn-primary w-full py-2.5 text-sm font-medium disabled:opacity-50"
      >
        {loading ? 'Отправка...' : 'Отправить отзыв'}
      </button>
    </div>
  )
}
