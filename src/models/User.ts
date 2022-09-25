import prisma from '../lib/prisma'
import Band from './Band'
import Gig from './Gig'

class User {
  constructor(
    public id: number,
    public username: string,
    public following?: Array<Partial<Band>>,
    public attending?: Array<Partial<Gig>>
  ) {}

  static async create(username: string): Promise<User> {
    const { id } = await prisma.user.create({
      data: {
        username,
      },
    })
    return new User(id, username)
  }

  static async update(id: number, newUsername: string): Promise<User> {
    const { username } = await prisma.user.update({
      where: { id },
      data: { username: newUsername },
    })
    return new User(id, username)
  }

  static async findById(id: number): Promise<User | null> {
    const record = await prisma.user.findUnique({
      where: { id },
      include: {
        following: true,
        attending: true,
      },
    })
    if (record === null) {
      throw new Error('User does not exist.')
    }
    const { username, following, attending } = record
    return new User(id, username, following, attending)
  }

  static async findByUsername(username: string): Promise<User | null> {
    const record = await prisma.user.findUnique({
      where: { username },
      include: {
        following: true,
        attending: true,
      },
    })
    if (record === null) {
      throw new Error('User does not exist.')
    }
    const { id, following, attending } = record
    return new User(id, username, following, attending)
  }
}

export default User
