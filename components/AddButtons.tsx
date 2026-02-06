'use client'

import { useState } from 'react'
import AddItemDialog from './AddItemDialog'
import AddLocationDialog from './AddLocationDialog'

interface Location {
  id: number
  name: string
}

interface AddButtonsProps {
  data: Location[]
}

export default function AddButtons({ data }: AddButtonsProps) {
  const [dialogOne, dialogDisplayOne] = useState(false)
  const [dialogTwo, dialogDisplayTwo] = useState(false)

  const handleClickOne = () => {
    dialogDisplayTwo(false)
    dialogDisplayOne(!dialogOne)
  }

  const handleClickTwo = () => {
    dialogDisplayOne(false)
    dialogDisplayTwo(!dialogTwo)
  }

  return (
    <div className="flex flex-row gap-4 py-4">
      <button
        onClick={handleClickOne}
        className="text-lg font-semibold px-4 py-2 bg-slate-800 text-red-50 rounded-lg cursor-pointer border-2 border-slate-800 hover:bg-red-50 hover:text-slate-800 focus:bg-red-50 focus:text-slate-800"
      >
        Add Food
      </button>
      {dialogOne && <AddItemDialog data={data} />}
      <button
        onClick={handleClickTwo}
        className="text-lg font-semibold px-4 py-2 bg-slate-800 text-red-50 rounded-lg cursor-pointer border-2 border-slate-800 hover:bg-red-50 hover:text-slate-800 focus:bg-red-50 focus:text-slate-800"
      >
        Add Location
      </button>
      {dialogTwo && <AddLocationDialog />}
    </div>
  )
}
