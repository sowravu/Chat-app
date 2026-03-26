import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import authRoutes from './src/interfaces/routes/authRoutes.js'

dotenv.config()

const app = express()

// Middlewares
app.use(cors())

app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)

// Default route
app.get('/', (req, res) => {
  res.send('API is running...')
})

export default app