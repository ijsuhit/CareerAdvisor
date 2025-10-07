const express = require('express');
const chains = require('./langchain/chains');
const app = express();
app.use(express.json());

app.post('/api/roadmap', async (req, res) => {
  const { currentRole, dreamJob, city } = req.body;
  try {
    const roadmap = await chains.generateRoadmap(currentRole, dreamJob, city);
    res.json({ status: "success", roadmap });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

app.listen(3001, () => console.log('Server running on port 3001.'));