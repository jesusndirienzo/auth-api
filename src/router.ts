import express, { RequestHandler, Router } from 'express'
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

/**
 * ULTRAHACK BELOW - wrap all routes with async handler
 * This is a hack to avoid having to wrap each route with an
 * async handler. This way we can write our controllers with
 * an error handler without having to wrap each route with a
 * try/catch block.
 */
const methods = ['get', 'post', 'delete', 'put', 'patch', 'options', 'head']
function asyncHandler(fn: RequestHandler): RequestHandler {
  // eslint-disable-next-line
  return (req, res, next) => {
    return Promise.resolve(fn(req, res, next)).catch(next)
  }
}
const wrapRoutesWithAsyncHandler = (router: Router): void => {
  router.stack.forEach((layer) => {
    if (layer.route) {
      methods.forEach((method) => {
        if (layer.route.methods[method]) {
          // @ts-expect-error
          layer.route.stack.forEach((stack) => {
            stack.handle = asyncHandler(stack.handle)
          })
        }
      })
    }
  })
}

wrapRoutesWithAsyncHandler(router)

export default router
