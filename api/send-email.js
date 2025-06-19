const express = require('express');
const nodemailer = require('nodemailer');

const router = express.Router();

router.post('/', async (req, res) => {
  const { subject, html } = req.body;

  // WARNING: For production, use environment variables for credentials!
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: 'info@reckersco.nl',
      pass: 'ctal bbmo oyzk igkb', // Use your app password
    },
  });

  try {
    await transporter.sendMail({
      from: 'BOL Expertise <info@reckersco.nl>',
      to: [
        'info@bol-expertise.nl',
        'peterreckers@gmail.com',
        'reckersco7@gmail.com',
        'happyrich820@gmail.com',
      ],
      subject,
      html,
    });
    res.status(200).json({ message: 'Email sent!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router; 