import { z } from 'zod'

const serverSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  // Add DATABASE_URL once a real DB is introduced (currently uses mock data)
  // DATABASE_URL: z.string().url(),
  // AUTH_SECRET: z.string().min(32),
})

const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
})

function validateEnv() {
  const server = serverSchema.safeParse(process.env)
  const client = clientSchema.safeParse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  })

  if (!server.success) {
    console.error('❌ Invalid server environment variables:', server.error.flatten())
    throw new Error('Invalid environment configuration')
  }
  if (!client.success) {
    console.error('❌ Invalid client environment variables:', client.error.flatten())
    throw new Error('Invalid environment configuration')
  }

  return { ...server.data, ...client.data }
}

export const env = validateEnv()
export type Env = ReturnType<typeof validateEnv>
