'use server'

import { prisma } from '../../prisma/prisma'

export async function getItems() {
  const items = await prisma.item.findMany({
    include: {
      location: true,
    },
  })

  return items
}

export async function getLocations() {
  const locations = await prisma.location.findMany()

  return locations
}

interface ItemInput {
  locationId: number
  name: string
  expiry: string
}

export async function addItem(input: ItemInput) {
  await prisma.item.create({
    data: {
      locationId: input.locationId,
      name: input.name,
      expiry: input.expiry,
    },
    include: {
      location: true,
    },
  })
}

interface LocationInput {
  name: string
}

export async function addLocation(input: LocationInput) {
  await prisma.location.create({
    data: {
      name: input.name,
    },
  })
}

export async function deleteItem(id: number) {
  await prisma.item.deleteMany({
    where: { id },
  })
}

export async function updateItem(id: number, input: ItemInput) {
  await prisma.item.update({
    where: { id },
    data: {
      locationId: input.locationId,
      name: input.name,
      expiry: input.expiry,
    },
  })
}
