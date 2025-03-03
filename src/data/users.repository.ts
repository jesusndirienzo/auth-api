import { User } from '@prisma/client'
import prisma from '../lib/prisma'

export async function create(username: string): Promise<User> {
  return await prisma.user.create({
    data: {
      username,
    },
  })
}

export async function update(id: number, newUsername: string): Promise<User> {
  return await prisma.user.update({
    where: { id },
    data: { username: newUsername },
  })
}

export async function findById(id: number): Promise<User> {
  return await prisma.user.findUniqueOrThrow({
    where: { id },
    include: {
      following: true,
      attending: true,
    },
  })
}

export async function findByUsername(username: string): Promise<User | null> {
  return await prisma.user.findUniqueOrThrow({
    where: { username },
    include: {
      following: true,
      attending: true,
    },
  })
}
