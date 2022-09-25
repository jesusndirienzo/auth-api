import { Band } from '@prisma/client'
import prisma from '../lib/prisma'

class Gig {
  constructor(
    public id: number,
    public date: Date,
    public venue: string,
    public band?: Partial<Band>
  ) {}

  static async getAll(): Promise<Gig[]> {
    return await prisma.gig.findMany({
      include: {
        band: true,
      },
    })
  }

  static async create(
    bandId: number,
    venue: string,
    date: Date
  ): Promise<Gig | null> {
    const { id } = await prisma.gig.create({
      data: {
        venue,
        date,
        band: {
          connect: { id: bandId },
        },
      },
    })
    return new Gig(id, date, venue)
  }

  static async findById(id: number): Promise<Gig | null> {
    return await prisma.gig.findUnique({ where: { id } })
  }

  static async allBandGigs(bandId: number): Promise<Gig[]> {
    return await prisma.gig.findMany({
      where: {
        bandId,
      },
    })
  }

  static async addAttendee(id: number, userId: number): Promise<Gig | null> {
    return await prisma.gig.update({
      where: { id },
      data: {
        attendees: {
          connect: [{ id: userId }],
        },
      },
    })
  }

  static async removeAttendee(id: number, userId: number): Promise<Gig | null> {
    return await prisma.gig.update({
      where: { id },
      data: {
        attendees: {
          disconnect: [{ id: userId }],
        },
      },
    })
  }
}

export default Gig
