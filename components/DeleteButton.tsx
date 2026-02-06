'use client'

import { deleteItem } from '@/app/actions/actions'
import { FormEvent } from 'react'

interface DeleteButtonProps {
  id: number
}

export default function DeleteButton({ id }: DeleteButtonProps) {
  const handleClick = async (e: FormEvent) => {
    e.preventDefault()

    try {
      await deleteItem(id)
      window.location.reload()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <button
      onClick={handleClick}
      className="text-lg font-semibold px-4 py-2 bg-slate-800 text-red-50 rounded-lg cursor-pointer border-2 border-slate-800 hover:bg-red-50 hover:text-slate-800 focus:bg-red-50 focus:text-slate-800"
    >
      Delete
    </button>
  )
}
