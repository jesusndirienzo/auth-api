import {
  jest,
  test,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
} from '@jest/globals'
import { Server } from 'http'
import { startServer } from '../app'
import prisma from '../lib/prisma'
import axios, { AxiosInstance, AxiosResponse } from 'axios'
import { buildUserInput } from '../../test/utils/generate'
import Logger from '../lib/logger'

let baseURL: string, server: Server, api: AxiosInstance

beforeAll(() => {
  server = startServer()
  const serverAddress = server.address() as any
  const PORT: string = serverAddress.port ?? '8080'
  baseURL = `http://localhost:${PORT}/`
  Logger.info(`Server started with baseURL: ${baseURL}`)
})

afterAll(() => {
  server.close()
})

beforeEach(() => {
  jest.resetAllMocks()
  api = axios.create({ baseURL })
})

afterAll(() => {
  server.close()
})

test('should connect to the database', async () => {
  const bands = await prisma.band.findMany()
  expect(bands).toEqual([])
})

test('should be able to create a user', async () => {
  const userInput = buildUserInput()
  const response = await api.post('/users', userInput)
  expect(response.data).toEqual({
    id: 1,
    username: userInput.username,
  })
})

test('should return an error if the username is duplicated', async () => {
  const userInput = buildUserInput()
  void (await api.post('/users', userInput))
  const response: AxiosResponse = await api
    .post('/users', userInput)
    .catch((request) => request.response)
  expect(response.status).toBe(400)
  expect(response.data).toMatchInlineSnapshot(`
    {
      "error": "username already exists",
    }
  `)
})

test('should be able to fetch an existing user', async () => {
  const userInput = buildUserInput()
  const createResponse = await api.post('/users', userInput)
  const userId: string = createResponse.data.id
  const response = await api.get(`/users/${userId}`)
  expect(response.data).toEqual({
    id: userId,
    username: userInput.username,
    attending: [],
    following: [],
  })
})
