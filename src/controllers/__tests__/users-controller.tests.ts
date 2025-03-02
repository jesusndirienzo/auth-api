import { jest, test, beforeEach, expect } from '@jest/globals'
import {
  buildUserInput,
  buildUserAPI,
  buildReq,
  buildRes,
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

  await UsersController.createUser(req, res)

  expect(createMock).toHaveBeenCalledWith(user.username)
  expect(createMock).toHaveBeenCalledTimes(1)

  expect(json).toHaveBeenCalledWith(userDB)
  expect(json).toHaveBeenCalledTimes(1)
})

test('createUser should fail if no username is provided', async () => {
  const createMock = jest.spyOn(User, 'create')

  const req = buildReq({})
  const res = buildRes()

  await expect(async () => {
    await UsersController.createUser(req, res)
  }).rejects.toThrowErrorMatchingInlineSnapshot(
    // eslint-disable-next-line @typescript-eslint/quotes
    `"Missing parameters: username"`
  )

  expect(createMock).toHaveBeenCalledTimes(0)
})
