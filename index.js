import { app } from './app.js'
import { env } from './config/env.js'
import { prisma } from './database/prisma.js'
import { logger } from './utils/logger.js'

const server = app.listen(env.PORT, () => logger.info(`Sheryar AI server listening on port ${env.PORT}`))

const stop = async () => {
  server.close()
  await prisma.$disconnect()
  process.exit(0)
}
process.on('SIGTERM', stop)
process.on('SIGINT', stop)
