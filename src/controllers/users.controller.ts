import { NextFunction, Request, Response } from 'express'
import User from '../models/User'

const UsersController = {
  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { username } = req.body
      if (username === undefined) {
        throw new Error('Missing parameters: username')
      }
      const user = await User.create(username)
      res.status(201).json(user)
    } catch (e) {
      next(e)
    }
  },
  async getUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params
      const user = await User.findById(parseInt(userId))
      if (user == null) {
        res.status(404)
        return
      }
      res.json(user)
    } catch (e) {
      next(e)
    }
  },
  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params
      const { username } = req.body
      const user = await User.update(parseInt(userId), username)
      res.status(201).json(user)
    } catch (e) {
      next(e)
    }
  },
}

export default UsersController
