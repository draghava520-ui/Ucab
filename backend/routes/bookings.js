const router = require('express').Router();
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

const drivers = [
  { name: 'Rajesh Yadav', phone: '+91-98765-43210', carModel: 'Maruti Suzuki Dzire', plateNumber: 'MH 12 AB 1234' },
  { name: 'Amit Patel', phone: '+91-91234-56789', carModel: 'Hyundai Aura', plateNumber: 'DL 05 CD 5678' },
  { name: 'Suresh Nair', phone: '+91-99887-76655', carModel: 'Tata Nexon', plateNumber: 'KA 03 EF 9012' },
  { name: 'Deepak Singh', phone: '+91-70123-45678', carModel: 'Toyota Innova', plateNumber: 'TN 09 GH 3456' },
];

const fareMap = { Economy: 672, Comfort: 1008, Premium: 1512, XL: 1848 };

router.post('/', auth, async (req, res) => {
  try {
    const { pickup, dropoff, cabType, donation, refreshments } = req.body;
    const driver = drivers[Math.floor(Math.random() * drivers.length)];
    const baseFare = fareMap[cabType] || 840;
    const refreshmentTotal = (refreshments || []).reduce((s, r) => s + r.price, 0);
    const fare = baseFare + refreshmentTotal + (donation || 0);
    const booking = await Booking.create({
      user: req.user.id, pickup, dropoff, cabType,
      fare, donation: donation || 0, refreshments: refreshments || [],
      driverName: driver.name, driverPhone: driver.phone,
      carModel: driver.carModel, plateNumber: driver.plateNumber,
      eta: Math.floor(Math.random() * 10) + 3,
      status: 'confirmed'
    });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { status: 'cancelled' }, { new: true }
    );
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
