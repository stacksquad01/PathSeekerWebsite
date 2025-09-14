const express = require('express');
const router = express.Router();

// Get all resources
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Resources endpoint - to be implemented',
    data: { resources: [] }
  });
});

module.exports = router;

