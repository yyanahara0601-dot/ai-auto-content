const express = require('express');
const cors = require('cors');
const { scrapeTrendingTools } = require('./scraper');
const { generateContent } = require('./generator');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/trending', async (req, res) => {
    try {
        const tools = await scrapeTrendingTools();
        res.json(tools);
    } catch (error) {
        res.status(500).json({ error: 'Failed to scrape tools' });
    }
});

app.post('/api/generate', async (req, res) => {
    try {
        const { tool } = req.body;
        const content = await generateContent(tool);
        res.json(content);
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate content' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
