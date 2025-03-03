import { Gig } from '@prisma/client'
import prisma from '../lib/prisma'

export async function getAll(): Promise<Gig[]> {
  return await prisma.gig.findMany({
    include: {
      band: true,
    },
  })
}

export async function create(
  bandId: number,
  venue: string,
  date: Date
): Promise<Gig> {
  return await prisma.gig.create({
    data: {
      venue,
      date,
      band: {
        connect: { id: bandId },
      },
    },
  })
}

export async function findById(id: number): Promise<Gig | null> {
  return await prisma.gig.findUnique({ where: { id } })
}

export async function allBandGigs(bandId: number): Promise<Gig[]> {
  return await prisma.gig.findMany({
    where: {
      bandId,
    },
  })
}

export async function addAttendeeToGig(
  gigId: number,
  userId: number
): Promise<Gig | null> {
  return await prisma.gig.update({
    where: { id: gigId },
    data: {
      attendees: {
        connect: [{ id: userId }],
      },
    },
  })
}

export async function removeAttendeeFromGig(
  gigId: number,
  userId: number
): Promise<Gig | null> {
  return await prisma.gig.update({
    where: { id: gigId },
    data: {
      attendees: {
        disconnect: [{ id: userId }],
      },
    },
  })
}
