import dotenv from 'dotenv'

dotenv.config({
  path: '.env.test',
})

process.env.PORT = '0'
process.env.ENV = 'test'
