const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pickup: { type: String, required: true },
  dropoff: { type: String, required: true },
  cabType: { type: String, enum: ['Economy', 'Comfort', 'Premium', 'XL'], required: true },
  fare: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'], default: 'confirmed' },
  driverName: { type: String },
  driverPhone: { type: String },
  carModel: { type: String },
  plateNumber: { type: String },
  eta: { type: Number },
  donation: { type: Number, default: 0 },
  refreshments: [{ name: String, price: Number }]
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
