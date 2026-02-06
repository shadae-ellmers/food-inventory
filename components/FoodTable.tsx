'use client'

import DeleteButton from './DeleteButton'
import EditButton from './EditButton'

interface Location {
  id: number
  name: string
}

interface Item {
  id: number
  name: string
  locationId: number
  expiry: Date
  location: {
    id: number
    name: string
  }
}

interface FoodTableProps {
  data: Item[]
  locations: Location[]
}

export default function FoodTable({ data, locations }: FoodTableProps) {
  const formatDate = (date: Date) => {
    const newDate = new Date(date).toLocaleDateString('en-NZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })

    return newDate
  }

  const headerData = ['Item', 'Location', 'Expiry', 'Actions']

  return (
    <table className="w-full text-xl">
      <thead>
        <tr>
          {headerData.map((item, index) => (
            <th
              scope="col"
              key={index}
              className={`${item !== 'Actions' ? 'border-2 border-slate-800 bg-red-200' : ''} w-1/4 p-2`}
            >
              {item === 'Actions' ? (
                <p className="border-0 h-0 w-0 -m-0.5 overflow-hidden p-0 absolute">
                  {item}
                </p>
              ) : (
                item
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td className="w-1/4 border-2 border-slate-800 p-2">{item.name}</td>
            <td className="w-1/4 border-2 border-slate-800 p-2">
              {item.location.name}
            </td>
            <td className="w-1/4 border-2 border-slate-800 p-2">
              {formatDate(item.expiry)}
            </td>

            <td className="w-1/4 py-2 pl-4 flex flex-row flex-nowrap gap-4">
              <EditButton item={item} locations={locations} />
              <DeleteButton id={item.id} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
