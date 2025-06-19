const express = require('express');
const cors = require('cors');
const sendEmailRouter = require('./api/send-email');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/send-email', sendEmailRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});