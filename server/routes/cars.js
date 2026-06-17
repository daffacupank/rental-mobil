const express = require('express');
const prisma = require('../utils/prisma');
const { requireAuth, requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const cars = await prisma.car.findMany();
    // Parse images array if stored as string
    const formattedCars = cars.map(car => ({
      ...car,
      images: JSON.parse(car.images)
    }));
    res.json(formattedCars);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const car = await prisma.car.findUnique({ where: { id: req.params.id } });
    if (!car) return res.status(404).json({ error: 'Car not found' });
    car.images = JSON.parse(car.images);
    res.json(car);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
