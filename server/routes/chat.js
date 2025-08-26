import express from 'express';

const router = express.Router();

// Get chat rooms
router.get('/rooms', async (req, res) => {
  try {
    // Define default chat rooms
    const rooms = [
      {
        id: 'general',
        name: 'General Discussion',
        description: 'General forex trading discussions'
      },
      {
        id: 'beginners',
        name: 'Beginners Corner',
        description: 'Questions and discussions for beginners'
      },
      {
        id: 'advanced',
        name: 'Advanced Strategies',
        description: 'Advanced trading strategies and analysis'
      },
      {
        id: 'market-analysis',
        name: 'Market Analysis',
        description: 'Daily market analysis and insights'
      }
    ];

    res.json({
      success: true,
      rooms
    });
  } catch (error) {
    console.error('Get chat rooms error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

export default router;