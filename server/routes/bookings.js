import express from 'express';
import Booking from '../models/Booking.js';
import Course from '../models/Course.js';
import { adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get user bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('course', 'title level')
      .sort({ scheduledDate: -1 });

    res.json({
      success: true,
      bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Create booking
router.post('/', async (req, res) => {
  try {
    const booking = new Booking({
      ...req.body,
      user: req.user._id
    });

    await booking.save();
    await booking.populate('course', 'title level');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Update booking status (Admin only)
router.put('/:id/status', adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('course user');

    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: 'Booking not found' 
      });
    }

    res.json({
      success: true,
      message: 'Booking status updated',
      booking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get all bookings (Admin only)
router.get('/admin/all', adminMiddleware, async (req, res) => {
  try {
    const { status, type } = req.query;
    let filter = {};
    
    if (status) filter.status = status;
    if (type) filter.type = type;

    const bookings = await Booking.find(filter)
      .populate('user', 'name email')
      .populate('course', 'title level')
      .sort({ scheduledDate: -1 });

    res.json({
      success: true,
      bookings
    });
  } catch (error) {
    console.error('Get admin bookings error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

export default router;