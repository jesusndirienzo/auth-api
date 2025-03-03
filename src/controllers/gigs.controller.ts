import { Request, Response } from 'express'
import * as GigsRepository from '../data/gigs.repository'

const GigsController = {
  async getAll(_: Request, res: Response) {
    const gigs = await GigsRepository.getAll()
    res.json(gigs)
  },
  async createGig(req: Request, res: Response) {
    const { bandId } = req.params
    const { date, venue } = req.body
    const gig = await GigsRepository.create(parseInt(bandId), venue, date)
    res.status(201).json(gig)
  },
  async getGigs(req: Request, res: Response) {
    const { bandId } = req.params
    const gigs = await GigsRepository.allBandGigs(parseInt(bandId))
    res.json(gigs)
  },
  async attend(req: Request, res: Response) {
    const { userId } = req.body
    const { gigId } = req.params
    const gig = await GigsRepository.addAttendeeToGig(
      parseInt(gigId),
      parseInt(userId)
    )
    res.json(gig)
  },
  async unattend(req: Request, res: Response) {
    const { userId } = req.body
    const { gigId } = req.params
    const gig = GigsRepository.removeAttendeeFromGig(
      parseInt(gigId),
      parseInt(userId)
    )
    res.json(gig)
  },
}

export default GigsController
