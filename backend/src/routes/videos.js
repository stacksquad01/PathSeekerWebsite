const express = require('express');
const router = express.Router();

// Get all videos
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Videos endpoint - to be implemented',
    data: { videos: [] }
  });
});

module.exports = router;

