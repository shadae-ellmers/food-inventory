import FoodTable from '@/components/FoodTable'
import { getItems, getLocations } from './actions/actions'
import AddButtons from '@/components/AddButtons'

export default async function Home() {
  const items = await getItems()

  const locations = await getLocations()

  return (
    <main className="bg-red-100 mx-8 my-4 px-8 py-4">
      <h1 className="text-3xl font-semibold">Food Inventory</h1>
      <AddButtons data={locations} />
      <FoodTable data={items} locations={locations} />
    </main>
  )
}
