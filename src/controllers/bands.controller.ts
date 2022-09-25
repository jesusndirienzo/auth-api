import { NextFunction, Request, Response } from 'express'
import Band from '../models/Band'

const BandsController = {
  async createBand(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body
      const band = await Band.create(name)
      res.status(201).json(band)
    } catch (e) {
      next(e)
    }
  },
  async getBands(_: Request, res: Response, next: NextFunction) {
    try {
      const bands = await Band.getAll()
      res.json(bands)
    } catch (e) {
      next(e)
    }
  },
  async getBand(req: Request, res: Response, next: NextFunction) {
    try {
      const { bandId } = req.params
      const band = await Band.findBy({ id: parseInt(bandId) })
      res.json(band)
    } catch (e) {
      next(e)
    }
  },
  async updateBand(req: Request, res: Response, next: NextFunction) {
    try {
      const { bandId } = req.params
      const { name } = req.body
      const band = await Band.update(parseInt(bandId), name)
      res.json(band)
    } catch (e) {
      next(e)
    }
  },
  async follow(req: Request, res: Response, next: NextFunction) {
    try {
      const { bandId } = req.params
      const { userId } = req.body
      const band = await Band.addFollower(parseInt(bandId), parseInt(userId))
      res.json(band)
    } catch (e) {
      next(e)
    }
  },
  async unfollow(req: Request, res: Response, next: NextFunction) {
    try {
      const { bandId } = req.params
      const { userId } = req.body
      const band = await Band.removeFollower(parseInt(bandId), parseInt(userId))
      res.json(band)
    } catch (e) {
      next(e)
    }
  },
}

export default BandsController
