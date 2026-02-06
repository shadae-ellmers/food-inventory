'use client'

import { addLocation } from '@/app/actions/actions'
import { ChangeEvent, FormEvent, useState } from 'react'

export default function AddLocationDialog() {
  const [formData, setFormData] = useState({
    name: '',
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      await addLocation({
        name: formData.name,
      })

      window.location.reload()
    } catch (err) {
      console.error(err)
    }
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleCancel = () => {
    window.location.reload()
  }

  return (
    <dialog className="absolute flex bg-red-50 top-0 left-0 px-8 py-4 text-xl">
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <label className="pb-4">
          Name
          <input
            name="name"
            value={formData.name}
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
