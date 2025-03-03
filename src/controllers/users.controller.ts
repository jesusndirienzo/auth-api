import { Request, Response } from 'express'
import * as UsersRepository from '../data/users.repository'
import { UserSchema, UserWithRelationsSchema } from '../api/schemas'

const UsersController = {
  async createUser(req: Request, res: Response) {
    const { username } = req.body
    if (username === undefined) {
      throw new Error('Missing parameters: username')
    }
    const user = await UsersRepository.create(username)
    res
      .status(201)
      .json(UserSchema.pick({ id: true, username: true }).parse(user))
  },
  async getUser(req: Request, res: Response) {
    const { userId } = req.params
    const user = await UsersRepository.findById(parseInt(userId))
    if (user == null) {
      res.status(404)
      return
    }
    res.json(UserWithRelationsSchema.omit({ createdAt: true }).parse(user))
  },
  async updateUser(req: Request, res: Response) {
    const { userId } = req.params
    const { username } = req.body
    const user = await UsersRepository.update(parseInt(userId), username)
    res
      .status(201)
      .json(UserSchema.pick({ id: true, username: true }).parse(user))
  },
}

export default UsersController
