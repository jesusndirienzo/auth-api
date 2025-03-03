import { Band } from '@prisma/client'
import prisma from '../lib/prisma'

interface BandWhereUniqueInput {
  id?: number
  username?: string
}

export async function create(newBandName: string): Promise<Band> {
  const band = await prisma.band.create({
    data: {
      name: newBandName,
    },
  })

  return band
}

export async function getAll(): Promise<Band[]> {
  return await prisma.band.findMany()
}

export async function findBy(
  query: BandWhereUniqueInput
): Promise<Band | null> {
  return await prisma.band.findUniqueOrThrow({
    where: query,
    include: {
      gigs: true,
    },
  })
}

export async function update(
  id: number,
  newName: string
): Promise<Band | null> {
  return await prisma.band.update({
    where: { id },
    data: {
      name: newName,
    },
  })
}

export async function addFollowerToBand(
  bandId: number,
  userId: number
): Promise<Band | null> {
  return await prisma.band.update({
    where: { id: bandId },
    data: {
      followedBy: {
        connect: [{ id: userId }],
      },
    },
    include: {
      followedBy: true,
    },
  })
}

export async function removeFollowerFromBand(
  bandId: number,
  userId: number
): Promise<Band | null> {
  return await prisma.band.update({
    where: { id: bandId },
    data: {
      followedBy: {
        disconnect: [{ id: userId }],
      },
    },
    include: {
      followedBy: true,
    },
  })
}
