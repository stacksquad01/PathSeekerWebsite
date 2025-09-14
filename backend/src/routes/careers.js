const express = require('express');
const router = express.Router();

// Get all careers
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Careers endpoint - to be implemented',
    data: { careers: [] }
  });
});

// Get career by ID
router.get('/:id', (req, res) => {
  res.json({
    success: true,
    message: 'Career detail endpoint - to be implemented',
    data: { career: null }
  });
});

module.exports = router;
