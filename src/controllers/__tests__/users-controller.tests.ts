import { jest, test, beforeEach, expect } from '@jest/globals'
import {
  buildUserInput,
  buildUserAPI,
  buildReq,
  buildRes,
} from '../../../test/utils/generate'
import * as UsersRepository from '../../data/users.repository'

import UsersController from '../users.controller'

jest.mock('../../data/users.repository')

beforeEach(() => {
  jest.resetAllMocks()
})

test('createUser should call User.create', async () => {
  const user = buildUserInput()
  const createMock = jest.spyOn(UsersRepository, 'create')
  const userDB = buildUserAPI({ id: 1, username: user.username })
  createMock.mockResolvedValueOnce(userDB)

  const req = buildReq({ body: user })
  const res = buildRes()
  const json = jest.spyOn(res, 'json')

  await UsersController.createUser(req, res)

  expect(createMock).toHaveBeenCalledWith(user.username)
  expect(createMock).toHaveBeenCalledTimes(1)

  expect(json).toHaveBeenCalledWith(
    expect.objectContaining({ id: 1, username: user.username })
  )
  expect(json).toHaveBeenCalledTimes(1)
})

test('createUser should fail if no username is provided', async () => {
  const createMock = jest.spyOn(UsersRepository, 'create')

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
