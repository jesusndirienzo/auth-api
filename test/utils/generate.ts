import { NextFunction, Request, Response } from 'express'
import { jest } from '@jest/globals'
import { faker } from '@faker-js/faker'
import {
  createRequest,
  createResponse,
  MockRequest,
  MockResponse,
} from 'node-mocks-http'
import { User } from '@prisma/client'

const getUsername = faker.internet.userName

interface UserInput {
  username: string
}
function buildUserInput(): UserInput {
  return {
    username: getUsername(),
  }
}

interface UserAPI {
  id: number
  username: string
}
function buildUserAPI(data?: Partial<UserAPI>): User {
  return {
    id: data?.id ?? 1,
    username: data?.username ?? getUsername(),
    createdAt: new Date(),
  }
}

function buildReq(overrides: {} = {}): MockRequest<Request> {
  return createRequest(overrides)
}

function buildRes(overrides: {} = {}): MockResponse<Response> {
  return createResponse(overrides)
}

function buildNext(impl: () => {} = (): any => {}): NextFunction {
  return jest.fn(impl).mockName('next')
}

export { buildUserInput, buildUserAPI, buildReq, buildRes, buildNext }
