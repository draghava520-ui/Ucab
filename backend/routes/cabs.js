const router = require('express').Router();
const auth = require('../middleware/auth');

const nearbyCabs = [
  { id: 1, type: 'Economy', driver: 'Ravi Kumar', rating: 4.7, eta: 4, fare: 672, seats: 4, car: 'Maruti Swift' },
  { id: 2, type: 'Comfort', driver: 'Priya Sharma', rating: 4.9, eta: 6, fare: 1008, seats: 4, car: 'Honda City' },
  { id: 3, type: 'Premium', driver: 'Arjun Mehta', rating: 4.8, eta: 8, fare: 1512, seats: 4, car: 'Toyota Camry' },
  { id: 4, type: 'XL', driver: 'Sunita Verma', rating: 4.6, eta: 5, fare: 1848, seats: 6, car: 'Mahindra XUV700' },
];

router.get('/nearby', auth, (req, res) => {
  const cabs = nearbyCabs.map(c => ({
    ...c,
    eta: c.eta + Math.floor(Math.random() * 3)
  }));
  res.json(cabs);
});

module.exports = router;
