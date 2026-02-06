'use client'

import { useState } from 'react'
import EditDialog from './EditDialog'

interface Location {
  id: number
  name: string
}

interface EditButtonProps {
  item: {
    id: number
    name: string
    locationId: number
    location: {
      id: number
      name: string
    }
    expiry: Date
  }
  locations: Location[]
}

export default function EditButton({ item, locations }: EditButtonProps) {
  const [dialog, dialogDisplay] = useState(false)

  const handleClick = () => {
    dialogDisplay(!dialog)
  }

  return (
    <>
      <button
        onClick={handleClick}
        className="text-lg font-semibold px-4 py-2 bg-slate-800 text-red-50 rounded-lg cursor-pointer border-2 border-slate-800 hover:bg-red-50 hover:text-slate-800 focus:bg-red-50 focus:text-slate-800"
      >
        Edit
      </button>
      {dialog && <EditDialog data={item} locations={locations} />}
    </>
  )
}
