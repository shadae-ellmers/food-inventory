'use client'

import { addItem } from '@/app/actions/actions'
import { ChangeEvent, FormEvent, useState } from 'react'
import Select from 'react-select'

interface SelectOption {
  value: number
  label: string
}

interface Location {
  id: number
  name: string
}

interface AddItemDialogProps {
  data: Location[]
}

export default function AddItemDialog({ data }: AddItemDialogProps) {
  const getNowForDateTime = () => {
    const date = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Pacific/Auckland',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .format(new Date())
      .replace(', ', 'T')

    return date
  }

  const [formData, setFormData] = useState({
    name: '',
    expiry: getNowForDateTime(),
  })

  const [selectedLocation, setSelectedLocation] = useState<SelectOption | null>(
    null,
  )

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      const localDate = formData.expiry
      const utcDate = new Date(localDate).toISOString()

      if (!selectedLocation) return

      await addItem({
        locationId: selectedLocation.value,
        name: formData.name,
        expiry: utcDate,
      })

      window.location.reload()
    } catch (err) {
      console.error(err)
    }
  }

  const handleCancel = () => {
    window.location.reload()
  }

  const uniqueId = 'addFoodItem'

  return (
    <dialog className="absolute flex bg-red-50 top-0 left-0 px-8 py-4 text-xl">
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <label className="pb-4">
          Name:
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-red-100 ml-2 p-2 text-slate-800 rounded-lg"
          />
        </label>
        <label className="pb-4">
          Location:
          <Select
            required
            instanceId={uniqueId}
            isMulti={false}
            options={data.map((location) => ({
              value: location.id,
              label: location.name,
            }))}
            value={selectedLocation}
            onChange={(selected) => {
              setSelectedLocation(selected as SelectOption | null)
            }}
            styles={{
              control: (baseStyles) => ({
                ...baseStyles,
                backgroundColor: '#ffe2e2',
                border: '2px solid #1d293d',
                color: '#1d293d',
                padding: '4px',
                borderRadius: '8px',
              }),
            }}
          />
        </label>
        <label className="pb-4">
          Expiry:
          <input
            name="expiry"
            type="date"
            value={formData.expiry}
            onChange={handleChange}
            required
            className="bg-red-100 ml-2 p-2 text-slate-800 rounded-lg"
          />
        </label>
        <button
          type="submit"
          className="text-lg font-semibold px-4 py-2 mb-4 bg-slate-800 text-red-50 rounded-lg cursor-pointer border-2 border-slate-800 hover:bg-red-50 hover:text-slate-800 focus:bg-red-50 focus:text-slate-800"
        >
          Submit
        </button>
        <button
          onClick={handleCancel}
          className="text-lg font-semibold px-4 py-2 bg-slate-800 text-red-50 rounded-lg cursor-pointer border-2 border-slate-800 hover:bg-red-50 hover:text-slate-800 focus:bg-red-50 focus:text-slate-800"
        >
          Cancel
        </button>
      </form>
    </dialog>
  )
}
