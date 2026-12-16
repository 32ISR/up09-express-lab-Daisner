const express = require('express')

const router = express.Router()

let cars = [
  {
    id: 1,
    brand: 'Toyota',
    model: 'Camry',
    year: 2022,
    color: 'Black',
    price: 2500000,
    mileage: 30000,
    isAvailable: true
  },
  {
    id: 2,
    brand: 'BMW',
    model: 'X5',
    year: 2021,
    color: 'White',
    price: 4500000,
    mileage: 45000,
    isAvailable: true
  },
  {
    id: 3,
    brand: 'Kia',
    model: 'K5',
    year: 2023,
    color: 'Red',
    price: 2200000,
    mileage: 15000,
    isAvailable: false
  }
]

router.get('/', (req, res) => {
  res.json(cars)
})

router.post('/', (req, res) => {
  const { brand, model, year, color, price, mileage, isAvailable } = req.body

  const newCar = {
    id: Date.now(),
    brand: brand.trim(),
    model: model.trim(),
    year: Number(year),
    color: color.trim(),
    price: Number(price),
    mileage: Number(mileage),
    isAvailable: isAvailable ?? false
  }

  cars.push(newCar)

  res.status(201).json(newCar)
})

router.get('/:id', (req, res) => {
  const carId = Number(req.params.id)

  const car = cars.find(car => car.id === carId)

  if (!car) {
    return res.status(404).json({
      message: 'Автомобиль не найден'
    })
  }

  res.json(car)
})

router.patch('/:id', (req, res) => {
  const carId = Number(req.params.id)

  const carIndex = cars.findIndex(car => car.id === carId)

  if (carIndex === -1) {
    return res.status(404).json({
      message: 'Автомобиль не найден'
    })
  }

  const { id, ...updates } = req.body

  cars[carIndex] = {
    ...cars[carIndex],
    ...updates
  }

  res.json(cars[carIndex])
})

router.delete('/:id', (req, res) => {
  const carId = Number(req.params.id)

  const car = cars.find(car => car.id === carId)

  if (!car) {
    return res.status(404).json({
      message: 'Автомобиль не найден'
    })
  }

  cars = cars.filter(car => car.id !== carId)

  res.status(204).end()
})

module.exports = router