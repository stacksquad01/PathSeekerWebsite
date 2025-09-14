const express = require('express');
const router = express.Router();

// Submit feedback
router.post('/', (req, res) => {
  res.json({
    success: true,
    message: 'Feedback submitted successfully',
    data: { feedback: null }
  });
});

module.exports = router;


