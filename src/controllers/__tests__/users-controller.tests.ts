import { jest, test, beforeEach, expect } from '@jest/globals'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime'
import {
  buildUserInput,
  buildUserAPI,
  buildReq,
  buildRes,
  buildNext,
} from '../../../test/utils/generate'
import User from '../../models/User'

import UsersController from '../users.controller'

jest.mock('../../models/User')

beforeEach(() => {
  jest.resetAllMocks()
})

test('createUser should call User.create', async () => {
  const user = buildUserInput()
  const createMock = jest.spyOn(User, 'create')
  const userDB = buildUserAPI({ id: 1, username: user.username })
  createMock.mockResolvedValueOnce(userDB)

  const req = buildReq({ body: user })
  const res = buildRes()
  const json = jest.spyOn(res, 'json')
  const next = buildNext()

  await UsersController.createUser(req, res, next)

  expect(createMock).toHaveBeenCalledWith(user.username)
  expect(createMock).toHaveBeenCalledTimes(1)

  expect(json).toHaveBeenCalledWith(userDB)
  expect(json).toHaveBeenCalledTimes(1)
})

test('createUser should fail if username exists', async () => {
  const user = buildUserInput()
  const createMock = jest.spyOn(User, 'create')
  const error = new PrismaClientKnownRequestError('', 'P2002', '', {
    tags: ['username'],
  })
  createMock.mockImplementationOnce(async () => {
    throw error
  })

  const req = buildReq({ body: user })
  const res = buildRes()
  const next = buildNext()

  await UsersController.createUser(req, res, next)

  expect(createMock).toHaveBeenCalledTimes(1)

  expect(next).toHaveBeenCalledWith(error)
  expect(next).toHaveBeenCalledTimes(1)
})

test('createUser should fail if no username is provided', async () => {
  const createMock = jest.spyOn(User, 'create')
  const error = new Error('Missing parameters: username')

  const req = buildReq({})
  const res = buildRes()
  const next = buildNext()

  await UsersController.createUser(req, res, next)

  expect(createMock).toHaveBeenCalledTimes(0)

  expect(next).toHaveBeenCalledWith(error)
  expect(next).toHaveBeenCalledTimes(1)
})
