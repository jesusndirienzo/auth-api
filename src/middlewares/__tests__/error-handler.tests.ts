import { faker } from '@faker-js/faker'
import { jest, test, expect, describe, beforeEach } from '@jest/globals'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime'
// import { PrismaClientKnownRequestError } from '@prisma/client/runtime'
import { buildReq, buildRes, buildNext } from '../../../test/utils/generate'
import errorHandler from '../error-handler'

beforeEach(() => {
  jest.resetAllMocks()
})

describe('ErrorHandler', () => {
  test('should respond with the error and 400', () => {
    const req = buildReq()
    const res = buildRes()
    const next = buildNext()

    const mockStatus = jest.spyOn(res, 'status')
    const mockJson = jest.spyOn(res, 'json')

    const message = faker.lorem.text()
    const error = new Error(message)

    errorHandler(error, req, res, next)

    expect(mockStatus).toHaveBeenCalledTimes(1)
    expect(mockStatus).toHaveBeenCalledWith(400)

    expect(mockJson).toHaveBeenCalledTimes(1)
    expect(mockJson).toHaveBeenCalledWith({ error: message })
  })

  test('should identify duplicate errors from prisma', () => {
    const req = buildReq()
    const res = buildRes()
    const next = buildNext()

    const mockStatus = jest.spyOn(res, 'status')
    const mockJson = jest.spyOn(res, 'json')

    const error = new PrismaClientKnownRequestError('', 'P2002', '', {
      target: ['username'],
    })

    errorHandler(error, req, res, next)

    expect(mockStatus).toHaveBeenCalledTimes(1)
    expect(mockStatus).toHaveBeenCalledWith(400)

    expect(mockJson).toHaveBeenCalledTimes(1)
    expect(mockJson).toMatchSnapshot()
  })

  test('should send a 500 error if the error is not identified', () => {
    const req = buildReq()
    const res = buildRes()
    const next = buildNext()

    const mockStatus = jest.spyOn(res, 'status')
    const mockJson = jest.spyOn(res, 'json')

    const error = new Error()

    errorHandler(error, req, res, next)

    expect(mockStatus).toHaveBeenCalledTimes(1)
    expect(mockStatus).toHaveBeenCalledWith(500)

    expect(mockJson).toHaveBeenCalledTimes(0)
  })
})
