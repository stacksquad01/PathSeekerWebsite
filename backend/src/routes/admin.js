const express = require('express');
const router = express.Router();

// Admin dashboard
router.get('/dashboard', (req, res) => {
  res.json({
    success: true,
    message: 'Admin dashboard endpoint - to be implemented',
    data: { stats: {} }
  });
});

module.exports = router;


