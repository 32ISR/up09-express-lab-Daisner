const express = require('express')
const carsRouter = require('./routes/cars')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date()

  res.on('finish', () => {
    console.log(
      startedAt,
      req.method,
      req.originalUrl
    )
  })

  next()
})

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Cars REST API!'
  })
})

app.use('/api/cars', carsRouter)

app.use((req, res) => {
  res.status(404).json({
    message: 'Маршрут не найден'
  })
})

module.exports = app