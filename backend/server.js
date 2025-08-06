const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/search', (req, res) => {
  const { query } = req.body;
  console.log('Search Query:', query);
  res.json({ message: `You searched for: "${query}"` });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});