const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());

app.get('/api/nodes', (req, res) => {
  const filePath = path.join(__dirname, '..', 'filesData.json');

  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) {
      console.error('Error reading filesData.json:', err);
      return res.status(500).json({ message: 'Failed to read files data' });
    }

    try {
      const json = JSON.parse(data);
      res.json(json);
    } catch (parseErr) {
      console.error('Error parsing filesData.json:', parseErr);
      res.status(500).json({ message: 'Invalid JSON in filesData.json' });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

