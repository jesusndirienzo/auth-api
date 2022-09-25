import yarn from 'yarn-programmatic'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.test' })

async function main(): Promise<void> {
  try {
    const result = await yarn.run(
      'prisma migrate reset',
      ['migrate', 'reset'],
      {
        env: process.env,
      }
    )
    console.log(result)
  } catch (e) {
    console.error(e)
  }
}

void main()
