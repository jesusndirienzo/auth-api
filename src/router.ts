import express from 'express'
import UsersController from './controllers/users.controller'
import BandsController from './controllers/bands.controller'
import GigsController from './controllers/gigs.controller'

const router = express.Router()

router.post('/users', UsersController.createUser)
router.get('/users/:userId', UsersController.getUser)
router.put('/users/:userId', UsersController.updateUser)

router.post('/bands', BandsController.createBand)
router.get('/bands', BandsController.getBands)
router.get('/bands/:bandId', BandsController.getBand)
router.put('/bands/:bandId', BandsController.updateBand)

router.post('/bands/:bandId/gigs', GigsController.createGig)
router.get('/bands/:bandId/gigs/:gigId', GigsController.getGigs)

router.get('/gigs', GigsController.getAll)

router.post('/bands/:bandId/gigs/:gigId/attend', GigsController.attend)
router.post('/bands/:bandId/gigs/:gigId/unattend', GigsController.unattend)

router.post('/bands/:bandId/follow', BandsController.follow)
router.post('/bands/:bandId/unfollow', BandsController.unfollow)

export default router
