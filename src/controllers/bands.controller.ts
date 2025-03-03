import { Request, Response } from 'express'
import * as BandsRepository from '../data/bands.repository'

const BandsController = {
  async createBand(req: Request, res: Response) {
    const { name } = req.body
    const band = await BandsRepository.create(name)
    res.status(201).json(band)
  },
  async getBands(_: Request, res: Response) {
    const bands = await BandsRepository.getAll()
    res.json(bands)
  },
  async getBand(req: Request, res: Response) {
    const { bandId } = req.params
    const band = await BandsRepository.findBy({ id: parseInt(bandId) })
    res.json(band)
  },
  async updateBand(req: Request, res: Response) {
    const { bandId } = req.params
    const { name } = req.body
    const band = await BandsRepository.update(parseInt(bandId), name)
    res.json(band)
  },
  async follow(req: Request, res: Response) {
    const { bandId } = req.params
    const { userId } = req.body
    const band = await BandsRepository.addFollowerToBand(
      parseInt(bandId),
      parseInt(userId)
    )
    res.json(band)
  },
  async unfollow(req: Request, res: Response) {
    const { bandId } = req.params
    const { userId } = req.body
    const band = await BandsRepository.removeFollowerFromBand(
      parseInt(bandId),
      parseInt(userId)
    )
    res.json(band)
  },
}

export default BandsController
