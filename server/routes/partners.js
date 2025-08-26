import express from 'express';
import Partner from '../models/Partner.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all active partners
router.get('/', async (req, res) => {
  try {
    const { featured } = req.query;
    let filter = { isActive: true };
    
    if (featured) filter.featured = featured === 'true';

    const partners = await Partner.find(filter).sort({ order: 1, createdAt: -1 });

    res.json({
      success: true,
      partners
    });
  } catch (error) {
    console.error('Get partners error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Create partner (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const partner = new Partner(req.body);
    await partner.save();

    res.status(201).json({
      success: true,
      message: 'Partner created successfully',
      partner
    });
  } catch (error) {
    console.error('Create partner error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

export default router;