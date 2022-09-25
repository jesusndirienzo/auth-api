import { NextFunction, Request, Response } from 'express'
import Gig from '../models/Gig'

const GigsController = {
  async getAll(_: Request, res: Response, next: NextFunction) {
    try {
      const gigs = await Gig.getAll()
      res.json(gigs)
    } catch (e) {
      next(e)
    }
  },
  async createGig(req: Request, res: Response, next: NextFunction) {
    try {
      const { bandId } = req.params
      const { date, venue } = req.body
      const gig = await Gig.create(parseInt(bandId), venue, date)
      res.status(201).json(gig)
    } catch (e) {
      next(e)
    }
  },
  async getGigs(req: Request, res: Response, next: NextFunction) {
    try {
      const { bandId } = req.params
      const gigs = await Gig.allBandGigs(parseInt(bandId))
      res.json(gigs)
    } catch (e) {
      next(e)
    }
  },
  async attend(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.body
      const { gigId } = req.params
      const gig = await Gig.addAttendee(parseInt(gigId), parseInt(userId))
      res.json(gig)
    } catch (e) {
      next(e)
    }
  },
  async unattend(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.body
      const { gigId } = req.params
      const gig = Gig.removeAttendee(parseInt(gigId), parseInt(userId))
      res.json(gig)
    } catch (e) {
      next(e)
    }
  },
}

export default GigsController
