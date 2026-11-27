import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import { env } from './config/env.js'
import { apiLimiter } from './middleware/rateLimit.js'
import { notFound, errorHandler } from './middleware/errors.js'
import routes from './routes/index.js'

export const app = express()

app.set('trust proxy', 1) // Render, Railway and AWS load balancers sit in front of the app
app.disable('x-powered-by')
app.use(helmet())
app.use(cors({ origin: env.CLIENT_ORIGIN.split(',').map((o) => o.trim()), methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] }))
// Phase 3 mounts /webhooks/whatsapp above this line: signature checks need the raw request body.
app.use(express.json({ limit: '100kb' }))
app.get('/', (req, res) => res.json({ ok: true, name: 'Sheryar AI' }))
app.use('/api', apiLimiter, routes)
app.use(notFound)
app.use(errorHandler)
