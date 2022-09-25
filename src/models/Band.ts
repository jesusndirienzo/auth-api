import prisma from '../lib/prisma'
import Gig from './Gig'
import User from './User'

interface BandWhereUniqueInput {
  id?: number
  username?: string
}

class Band {
  constructor(
    public id: number,
    public name: string,
    public gigs?: Array<Partial<Gig>>,
    public followedBy?: Array<Partial<User>>
  ) {}

  static async create(newBandName: string): Promise<Band> {
    const { id, name } = await prisma.band.create({
      data: {
        name: newBandName,
      },
    })

    return new Band(id, name)
  }

  static async getAll(): Promise<Band[]> {
    const recordSet = await prisma.band.findMany()
    return recordSet.map(({ id, name }) => new Band(id, name))
  }

  static async findBy(query: BandWhereUniqueInput): Promise<Band | null> {
    const record = await prisma.band.findUnique({
      where: query,
      include: {
        gigs: true,
      },
    })
    if (record === null) throw new Error('Band not found')
    const { id, name, gigs } = record
    return new Band(id, name, gigs)
  }

  static async update(id: number, newName: string): Promise<Band | null> {
    const { name } = await prisma.band.update({
      where: { id },
      data: {
        name: newName,
      },
    })
    return new Band(id, name)
  }

  static async addFollower(id: number, userId: number): Promise<Band | null> {
    const { name, followedBy } = await prisma.band.update({
      where: { id },
      data: {
        followedBy: {
          connect: [{ id: userId }],
        },
      },
      include: {
        followedBy: true,
      },
    })

    return new Band(id, name, undefined, followedBy)
  }

  static async removeFollower(
    id: number,
    userId: number
  ): Promise<Band | null> {
    const { name, followedBy } = await prisma.band.update({
      where: { id },
      data: {
        followedBy: {
          disconnect: [{ id: userId }],
        },
      },
      include: {
        followedBy: true,
      },
    })

    return new Band(id, name, undefined, followedBy)
  }
}

export default Band
